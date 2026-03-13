// const express = require('express');
// const router = express.Router();
// const pool = require('../db');

// router.post('/subscribe', async (req, res) => {
//   const { userId, channel } = req.body;

//   await pool.query(
//     `INSERT INTO user_subscriptions (user_id, channel)
//      VALUES ($1, $2)
//      ON CONFLICT DO NOTHING`,
//     [userId, channel]
//   );

//   res.status(201).json({
//     status: 'subscribed',
//     userId,
//     channel
//   });
// });

// router.post('/unsubscribe', async (req, res) => {
//   const { userId, channel } = req.body;

//   await pool.query(
//     `DELETE FROM user_subscriptions
//      WHERE user_id = $1 AND channel = $2`,
//     [userId, channel]
//   );

//   res.json({
//     status: 'unsubscribed',
//     userId,
//     channel
//   });
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const pool = require('../db');

router.post('/subscribe', async (req, res) => {
  try {
    const { userId, channel } = req.body;

    if (!userId || !channel) {
      return res.status(400).json({ error: "Missing userId or channel" });
    }

    await pool.query(
      `INSERT INTO user_subscriptions (user_id, channel)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [userId, channel]
    );

    res.status(201).json({
      status: 'subscribed',
      userId,
      channel
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post('/unsubscribe', async (req, res) => {
  try {
    const { userId, channel } = req.body;

    if (!userId || !channel) {
      return res.status(400).json({ error: "Missing userId or channel" });
    }

    await pool.query(
      `DELETE FROM user_subscriptions
       WHERE user_id = $1 AND channel = $2`,
      [userId, channel]
    );

    res.json({
      status: 'unsubscribed',
      userId,
      channel
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;