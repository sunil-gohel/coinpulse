import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 50 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email address'],
    },
    passwordHash: { type: String, required: true, select: false },
    currency: { type: String, enum: ['usd', 'inr'], default: 'usd' },
  },
  {
    timestamps: true,
    // Whitelist instead of deleting fields, so a new sensitive field can never leak by accident.
    toJSON: {
      transform: (doc, ret) => ({
        id: ret._id.toString(),
        name: ret.name,
        email: ret.email,
        currency: ret.currency,
      }),
    },
  },
);

export const User = mongoose.model('User', userSchema);
