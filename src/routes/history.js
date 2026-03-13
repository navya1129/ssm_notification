// const express = require('express');
// const router = express.Router();
// const pool = require('../db');

// router.get('/history', async (req, res) => {
//   const { channel, afterId, limit = 50 } = req.query;

//   let query = `SELECT * FROM events WHERE channel = $1`;
//   const values = [channel];

//   if (afterId) {
//     query += ` AND id > $2`;
//     values.push(afterId);
//   }

//   query += ` ORDER BY id ASC LIMIT ${limit}`;

//   const result = await pool.query(query, values);

//   res.json({
//     events: result.rows.map(e => ({
//       id: e.id,
//       channel: e.channel,
//       eventType: e.event_type,
//       payload: e.payload,
//       createdAt: e.created_at
//     }))
//   });
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/history', async (req, res) => {
  try {
    const { channel, afterId, limit = 50 } = req.query;

    if (!channel) {
      return res.status(400).json({ error: "Channel is required" });
    }

    let query = `SELECT * FROM events WHERE channel = $1`;
    const values = [channel];

    if (afterId) {
      query += ` AND id > $2`;
      values.push(afterId);
    }

    query += ` ORDER BY id ASC LIMIT ${limit}`;

    const result = await pool.query(query, values);

    res.json({
      events: result.rows.map(e => ({
        id: e.id,
        channel: e.channel,
        eventType: e.event_type,
        payload: e.payload,
        createdAt: e.created_at
      }))
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;