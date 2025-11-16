require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./router/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Allow the Vite dev server origin by default
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176', 'http://localhost:3000'], credentials: true }));
app.use(express.json());

app.use('/api', authRoutes);

// Basic health check
app.get('/', (req, res) => res.json({ ok: true, timestamp: Date.now() }));

// Generic error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Server error' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
