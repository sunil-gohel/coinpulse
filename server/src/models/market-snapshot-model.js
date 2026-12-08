import mongoose from 'mongoose';

// Last good CoinGecko response, served when the API is down or rate limited.
const marketSnapshotSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    fetchedAt: { type: Date, required: true },
  },
  { timestamps: true },
);

export const MarketSnapshot = mongoose.model('MarketSnapshot', marketSnapshotSchema);
