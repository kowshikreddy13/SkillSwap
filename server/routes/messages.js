const express = require('express');
const Message = require('../models/Message');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/messages/:partnerId — get conversation between current user and partner
router.get('/:partnerId', protect, async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { senderId: req.user._id, receiverId: req.params.partnerId },
        { senderId: req.params.partnerId, receiverId: req.user._id },
      ],
    }).sort({ createdAt: 1 });

    // Mark messages from partner as read
    await Message.updateMany(
      { senderId: req.params.partnerId, receiverId: req.user._id, read: false },
      { read: true }
    );

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching messages.' });
  }
});

// GET /api/messages — get all unique conversations (inbox)
router.get('/', protect, async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [{ senderId: req.user._id }, { receiverId: req.user._id }],
    })
      .populate('senderId', 'name avatar')
      .populate('receiverId', 'name avatar')
      .sort({ createdAt: -1 });

    // Get unique conversation partners
    const seen = new Set();
    const conversations = [];
    for (const msg of messages) {
      const partner =
        msg.senderId._id.toString() === req.user._id.toString()
          ? msg.receiverId
          : msg.senderId;
      if (!seen.has(partner._id.toString())) {
        seen.add(partner._id.toString());
        conversations.push({ partner, lastMessage: msg });
      }
    }
    res.json(conversations);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching conversations.' });
  }
});

// POST /api/messages — send a message
router.post('/', protect, async (req, res) => {
  try {
    const { receiverId, text } = req.body;
    if (!receiverId || !text?.trim()) {
      return res.status(400).json({ message: 'receiverId and text are required.' });
    }

    const message = await Message.create({
      senderId: req.user._id,
      receiverId,
      text: text.trim(),
    });

    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: 'Error sending message.' });
  }
});

module.exports = router;
