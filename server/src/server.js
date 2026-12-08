import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import app from './app.js';

try {
  await connectDB();
} catch (error) {
  console.error(`Could not connect to MongoDB: ${error.message}`);
  console.error('Check MONGODB_URI in server/.env and Network Access in MongoDB Atlas.');
  process.exit(1);
}

// Express 5 passes listen errors to this callback instead of throwing them,
// so without this check a busy port fails silently and the process exits 0.
app.listen(env.PORT, (error) => {
  if (error) {
    if (error.code === 'EADDRINUSE') {
      console.error(
        `Port ${env.PORT} is already in use. Stop the other process (lsof -i :${env.PORT}) or set a different PORT in server/.env.`,
      );
    } else {
      console.error('Failed to start server:', error);
    }
    process.exit(1);
  }
  console.log(`CoinPulse API running on http://localhost:${env.PORT}`);
});
