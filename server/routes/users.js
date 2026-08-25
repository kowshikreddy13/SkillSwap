const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/users — get all users except current user
router.get('/', protect, async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id } }).select('-passwordHash');
    const publicUsers = users.map((u) => {
      const obj = u.toObject();
      obj.id = obj._id.toString();
      return obj;
    });
    res.json(publicUsers);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching users.' });
  }
});

// GET /api/users/me — get current logged-in user
router.get('/me', protect, async (req, res) => {
  const obj = req.user.toObject();
  obj.id = obj._id.toString();
  delete obj.passwordHash;
  res.json(obj);
});

// GET /api/users/:id — get user by ID
router.get('/:id', protect, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'User not found.' });
    const obj = user.toObject();
    obj.id = obj._id.toString();
    res.json(obj);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching user.' });
  }
});

// PUT /api/users/:id — update user profile
router.put('/:id', protect, async (req, res) => {
  try {
    if (req.params.id !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this profile.' });
    }

    const allowedFields = ['name', 'avatar', 'skillsOffered', 'skillsWanted'];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).select('-passwordHash');

    const obj = user.toObject();
    obj.id = obj._id.toString();
    res.json(obj);
  } catch (err) {
    res.status(500).json({ message: 'Error updating profile.' });
  }
});

module.exports = router;
