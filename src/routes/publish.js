// const express = require('express');
// const router = express.Router();
// const pool = require('../db');
// const { broadcast } = require('../services/connectionManager');

// router.post('/publish', async (req, res) => {
//   const { channel, eventType, payload } = req.body;

//   if (!channel || !eventType || !payload) {
//     return res.status(400).json({ error: 'Invalid body' });
//   }

//   const result = await pool.query(
//     `INSERT INTO events (channel, event_type, payload)
//      VALUES ($1, $2, $3)
//      RETURNING *`,
//     [channel, eventType, payload]
//   );

//   const event = result.rows[0];

//   const sseMessage =
// `id: ${event.id}
// event: ${event.event_type}
// data: ${JSON.stringify(event.payload)}

// `;

//   broadcast(channel, sseMessage);

//   res.status(202).send();
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const pool = require('../db');
const { broadcast } = require('../services/connectionManager');

router.post('/publish', async (req, res) => {
  try {
    const { channel, eventType, payload } = req.body;

    if (!channel || !eventType || !payload) {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    const result = await pool.query(
      `INSERT INTO events (channel, event_type, payload)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [channel, eventType, payload]
    );

    const event = result.rows[0];

    const sseMessage =
`id: ${event.id}
event: ${event.event_type}
data: ${JSON.stringify(event.payload)}

`;

    broadcast(channel, sseMessage);

    res.status(202).send();

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;