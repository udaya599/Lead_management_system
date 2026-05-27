const express = require('express');
const cors = require('cors');

require('dotenv').config();

const app = express();

app.use(cors());

app.use(express.json());

const leadRoutes = require('./routes/leadRoutes');

app.use('/api/leads', leadRoutes);

app.get('/', (req, res) => {
  res.send('Lead Management API Running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});