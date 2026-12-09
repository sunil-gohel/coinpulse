import mongoose from 'mongoose';

export const WATCHLIST_MAX = 50;

// DATABASE_SCHEMA.md §2: one document per user holding CoinGecko ids.
const watchlistSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    coinIds: {
      type: [String],
      default: [],
      validate: [(ids) => ids.length <= WATCHLIST_MAX, `A watchlist can hold at most ${WATCHLIST_MAX} coins`],
    },
  },
  { timestamps: true },
);

export const Watchlist = mongoose.model('Watchlist', watchlistSchema);
