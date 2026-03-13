require('dotenv').config();
const express = require('express');
const cors = require('cors');

const publishRoute = require('./routes/publish');
const streamRoute = require('./routes/stream');
const subscriptionRoute = require('./routes/subscriptions');
const historyRoute = require('./routes/history');
const activeConnectionsRoute = require('./routes/activeConnections');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.use('/api/events', publishRoute);
app.use('/api/events', streamRoute);
app.use('/api/events/channels', subscriptionRoute);
app.use('/api/events', historyRoute);
app.use('/api/events', activeConnectionsRoute);
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});