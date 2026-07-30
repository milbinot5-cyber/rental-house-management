const express = require('express');
const { db } = require('../utils/db');

const router = express.Router();

router.get('/rooms', async (req, res) => {
  const rooms = await db('rooms').select('*');
  return res.json(rooms);
});

router.get('/settings', async (req, res) => {
  const rows = await db('settings').select('*');
  const settings = rows.reduce((acc, row) => ({ ...acc, [row.key]: row.value }), {});
  return res.json(settings);
});

module.exports = router;