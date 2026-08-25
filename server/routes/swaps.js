const express = require('express');
const SwapRequest = require('../models/SwapRequest');
const { protect } = require('../middleware/auth');

const router = express.Router();

// POST /api/swaps — create swap request
router.post('/', protect, async (req, res) => {
  try {
    const { targetId, skillOffered, skillWanted, message } = req.body;

    // Check for duplicate pending swap
    const existing = await SwapRequest.findOne({
      initiatorId: req.user._id,
      targetId,
      status: 'pending',
    });
    if (existing) {
      return res.status(409).json({ message: 'A pending swap request already exists for this user.' });
    }

    const swap = await SwapRequest.create({
      initiatorId: req.user._id,
      targetId,
      skillOffered,
      skillWanted,
      message,
    });

    await swap.populate(['initiatorId', 'targetId']);
    res.status(201).json(swap);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating swap request.' });
  }
});

// GET /api/swaps — get all swaps for current user
router.get('/', protect, async (req, res) => {
  try {
    const swaps = await SwapRequest.find({
      $or: [{ initiatorId: req.user._id }, { targetId: req.user._id }],
    })
      .populate('initiatorId', '-passwordHash')
      .populate('targetId', '-passwordHash')
      .sort({ createdAt: -1 });

    res.json(swaps);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching swaps.' });
  }
});

// PUT /api/swaps/:id — update swap status
router.put('/:id', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const swap = await SwapRequest.findById(req.params.id);

    if (!swap) return res.status(404).json({ message: 'Swap not found.' });

    // Only the target user can accept/decline; initiator can cancel
    const isTarget = swap.targetId.toString() === req.user._id.toString();
    const isInitiator = swap.initiatorId.toString() === req.user._id.toString();

    if (!isTarget && !isInitiator) {
      return res.status(403).json({ message: 'Not authorized.' });
    }

    swap.status = status;
    await swap.save();
    await swap.populate(['initiatorId', 'targetId']);
    res.json(swap);
  } catch (err) {
    res.status(500).json({ message: 'Error updating swap.' });
  }
});

module.exports = router;
