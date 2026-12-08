import app from './app.js';

// Not 5000: macOS AirPlay Receiver listens on that port.
const PORT = Number(process.env.PORT) || 5050;

// Express 5 passes listen errors to this callback instead of throwing them,
// so without this check a busy port fails silently and the process exits 0.
app.listen(PORT, (error) => {
  if (error) {
    if (error.code === 'EADDRINUSE') {
      console.error(
        `Port ${PORT} is already in use. Stop the other process (lsof -i :${PORT}) or set a different PORT in server/.env.`,
      );
    } else {
      console.error('Failed to start server:', error);
    }
    process.exit(1);
  }
  console.log(`CoinPulse API running on http://localhost:${PORT}`);
});
