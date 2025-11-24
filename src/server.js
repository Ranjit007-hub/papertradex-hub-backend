require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// basic health route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'development' });
});

// mount trade routes (optional)
try {
  const tradeRoutes = require('./routes/tradeRoutes');
  app.use('/api/trade', tradeRoutes);
} catch (err) {
  console.warn('tradeRoutes not found yet - skipping routes');
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});