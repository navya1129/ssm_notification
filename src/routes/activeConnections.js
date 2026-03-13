const express = require('express');
const router = express.Router();
const { activeConnectionsCount } = require('../services/connectionManager');

router.get('/active-connections', (req, res) => {
  res.json({
    activeConnections: activeConnectionsCount()
  });
});

module.exports = router;