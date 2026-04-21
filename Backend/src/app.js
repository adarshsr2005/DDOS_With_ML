const express        = require('express');
const cors           = require('cors');
const trafficRoutes  = require('./routes/trafficRoutes');
require('dotenv').config();

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.use('/api/traffic', trafficRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Node server running on http://localhost:${PORT}`);
});