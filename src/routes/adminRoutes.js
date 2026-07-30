const express = require('express');
const multer = require('multer');
const path = require('path');
const bcrypt = require('bcryptjs');
const { db } = require('../utils/db');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();
const upload = multer({ dest: path.join(__dirname, '..', '..', 'uploads') });

router.use(authMiddleware('admin'));

router.get('/summary', async (req, res) => {
  const monthlyIncome = await db('payments').sum('amount as total').first();
  const tenants = await db('users').where({ role: 'tenant' });
  return res.json({ income: monthlyIncome.total || 0, tenants });
});

router.post('/rooms', async (req, res) => {
  const room = {
    name: req.body.name,
    description: req.body.description,
    rent: req.body.rent || 0,
    available: true,
    images: JSON.stringify(req.body.images || []),
  };
  const [id] = await db('rooms').insert(room);
  return res.json({ id, ...room });
});

router.delete('/rooms/:id', async (req, res) => {
  await db('rooms').where({ id: req.params.id }).del();
  return res.json({ success: true });
});

router.post('/settings', upload.single('background'), async (req, res) => {
  const updates = [];
  if (req.body.footerText) {
    updates.push(db('settings').where({ key: 'visitorFooter' }).update({ value: req.body.footerText }));
  }
  if (req.file) {
    const backgroundUrl = `/uploads/${req.file.filename}`;
    updates.push(db('settings').where({ key: 'visitorBackground' }).update({ value: backgroundUrl }));
  }
  if (req.body.paymentMethods) {
    updates.push(db('settings').where({ key: 'paymentMethods' }).update({ value: JSON.stringify(req.body.paymentMethods) }));
  }
  if (req.body.telegramToken) {
    updates.push(db('settings').where({ key: 'telegramToken' }).update({ value: req.body.telegramToken }));
  }
  if (req.body.telegramChatId) {
    updates.push(db('settings').where({ key: 'telegramChatId' }).update({ value: req.body.telegramChatId }));
  }
  if (req.body.smsApiKey) {
    updates.push(db('settings').where({ key: 'smsApiKey' }).update({ value: req.body.smsApiKey }));
  }
  if (req.body.smsSender) {
    updates.push(db('settings').where({ key: 'smsSender' }).update({ value: req.body.smsSender }));
  }
  await Promise.all(updates);
  return res.json({ success: true });
});

router.post('/payments/:paymentId/notify', async (req, res) => {
  const payment = await db('payments').where({ id: req.params.paymentId }).first();
  if (!payment) {
    return res.status(404).json({ error: 'Payment not found' });
  }
  const notify = require('../utils/notifications');
  await notify.sendPaymentApprovalRequest(payment);
  return res.json({ success: true });
});

router.put('/users/:id/password', async (req, res) => {
  const hash = await bcrypt.hash(req.body.newPassword, 10);
  await db('users').where({ id: req.params.id }).update({ password: hash });
  return res.json({ success: true });
});

router.delete('/users/:id', async (req, res) => {
  await db('users').where({ id: req.params.id }).del();
  return res.json({ success: true });
});

module.exports = router;
