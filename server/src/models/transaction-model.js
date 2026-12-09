import mongoose from 'mongoose';

// DATABASE_SCHEMA.md §3. Holdings are not stored: they are replayed from these on every request.
const transactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    coinId: { type: String, required: true },
    symbol: { type: String, required: true, uppercase: true, trim: true },
    coinName: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    type: { type: String, enum: ['buy', 'sell'], required: true },
    quantity: { type: Number, required: true, min: Number.MIN_VALUE },
    pricePerCoin: { type: Number, required: true, min: 0 },
    fee: { type: Number, default: 0, min: 0 },
    date: { type: Date, required: true },
    note: { type: String, default: '', maxlength: 200, trim: true },
  },
  {
    timestamps: true,
    toJSON: {
      // Whitelist, like the User model: userId and internals never reach the client.
      transform: (doc, ret) => ({
        id: ret._id.toString(),
        coinId: ret.coinId,
        symbol: ret.symbol,
        coinName: ret.coinName,
        image: ret.image,
        type: ret.type,
        quantity: ret.quantity,
        pricePerCoin: ret.pricePerCoin,
        fee: ret.fee,
        date: ret.date,
        note: ret.note,
      }),
    },
  },
);

transactionSchema.index({ userId: 1, date: -1 }); // list newest first
transactionSchema.index({ userId: 1, coinId: 1 }); // replay one coin's history

export const Transaction = mongoose.model('Transaction', transactionSchema);
