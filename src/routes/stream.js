// const express = require('express');
// const router = express.Router();
// const pool = require('../db');
// const { addConnection, removeConnection } = require('../services/connectionManager');

// router.get('/stream', async (req, res) => {
//   const { userId, channels } = req.query;
//   const lastEventId = req.header('Last-Event-ID');

//   if (!userId || !channels) {
//     return res.status(400).json({ error: 'Missing params' });
//   }

//   const channelList = channels.split(',');

//   res.set({
//     'Content-Type': 'text/event-stream',
//     'Cache-Control': 'no-cache',
//     'Connection': 'keep-alive'
//   });

//   res.flushHeaders();

//   // REPLAY
//   if (lastEventId) {
//     const replay = await pool.query(
//       `SELECT * FROM events
//        WHERE channel = ANY($1)
//        AND id > $2
//        ORDER BY id ASC`,
//       [channelList, lastEventId]
//     );

//     replay.rows.forEach(event => {
//       res.write(
// `id: ${event.id}
// event: ${event.event_type}
// data: ${JSON.stringify(event.payload)}

// `);
//     });
//   }

//   channelList.forEach(channel => {
//     addConnection(channel, res);
//   });

//   const heartbeat = setInterval(() => {
//     res.write(': heartbeat\n\n');
//   }, 30000);

//   req.on('close', () => {
//     clearInterval(heartbeat);
//     removeConnection(res);
//   });
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const pool = require('../db');
const {
  addConnection,
  removeConnection
} = require('../services/connectionManager');

router.get('/stream', async (req, res) => {
  try {
    const { userId, channels } = req.query;
    const lastEventId = req.header('Last-Event-ID');

    if (!userId || !channels) {
      return res.status(400).json({ error: 'Missing userId or channels' });
    }

    const channelList = channels.split(',');

    // Validate subscriptions
    const subscriptionCheck = await pool.query(
      `SELECT channel FROM user_subscriptions
       WHERE user_id = $1
       AND channel = ANY($2)`,
      [userId, channelList]
    );

    const allowedChannels = subscriptionCheck.rows.map(r => r.channel);

    if (allowedChannels.length === 0) {
      return res.status(403).json({
        error: "User not subscribed to requested channels"
      });
    }

    res.set({
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    });

    res.flushHeaders();

    // 🔁 Replay logic
    if (lastEventId) {
      const replay = await pool.query(
        `SELECT * FROM events
         WHERE channel = ANY($1)
         AND id > $2
         ORDER BY id ASC`,
        [allowedChannels, lastEventId]
      );

      replay.rows.forEach(event => {
        res.write(
`id: ${event.id}
event: ${event.event_type}
data: ${JSON.stringify(event.payload)}

`);
      });
    }

    // Add active connections
    allowedChannels.forEach(channel => {
      addConnection(channel, res);
    });

    // 💓 Heartbeat
    const heartbeat = setInterval(() => {
      res.write(': heartbeat\n\n');
    }, 30000);

    req.on('close', () => {
      clearInterval(heartbeat);
      removeConnection(res);
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;