const mongoose = require('mongoose');

const SwapRequestSchema = new mongoose.Schema(
  {
    initiatorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['pending', 'active', 'completed', 'declined'],
      default: 'pending',
    },
    skillOffered: {
      id: String,
      name: String,
      category: String,
      level: String,
    },
    skillWanted: {
      id: String,
      name: String,
      category: String,
      level: String,
    },
    message: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SwapRequest', SwapRequestSchema);
