const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const SkillSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ['Coding', 'Design', 'Music', 'Language', 'Marketing', 'Academic'],
    required: true,
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true,
  },
});

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    avatar: {
      type: String,
      default: 'https://api.dicebear.com/7.x/initials/svg?seed=User',
    },
    skillsOffered: { type: [SkillSchema], default: [] },
    skillsWanted: { type: [SkillSchema], default: [] },
    rating: { type: Number, default: 5.0, min: 0, max: 5 },
    swapsCompleted: { type: Number, default: 0 },
    points: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    badges: { type: [String], default: ['Newcomer'] },
  },
  { timestamps: true }
);

// Hash password before save
UserSchema.pre('save', async function (next) {
  if (!this.isModified('passwordHash')) return next();
  this.passwordHash = await bcrypt.hash(this.passwordHash, 12);
  next();
});

// Compare password helper
UserSchema.methods.comparePassword = async function (plainPassword) {
  return bcrypt.compare(plainPassword, this.passwordHash);
};

// Return safe public user (no passwordHash)
UserSchema.methods.toPublic = function () {
  const obj = this.toObject();
  delete obj.passwordHash;
  obj.id = obj._id.toString();
  return obj;
};

module.exports = mongoose.model('User', UserSchema);
