const express = require('express');
const multer = require('multer');
const path = require('path');
const { db } = require('../utils/db');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();
const upload = multer({ dest: path.join(__dirname, '..', '..', 'uploads') });

router.use(authMiddleware('tenant'));

router.get('/dashboard', async (req, res) => {
  const tenant = await db('users').where({ id: req.user.id }).first();
  return res.json({ tenant, timestamp: new Date() });
});

router.get('/payments', async (req, res) => {
  const payments = await db('payments').where({ tenantId: req.user.id });
  return res.json(payments);
});

router.post('/requests', upload.single('attachment'), async (req, res) => {
  const request = {
    tenantId: req.user.id,
    roomId: req.body.roomId,
    type: req.body.type,
    subject: req.body.subject,
    message: req.body.message,
    attachmentUrl: req.file ? `/uploads/${req.file.filename}` : null,
    status: 'open',
  };
  const [id] = await db('requests').insert(request);
  return res.json({ id, ...request });
});

router.post('/payments', async (req, res) => {
  const payment = {
    tenantId: req.user.id,
    roomId: req.body.roomId,
    paymentType: req.body.paymentType,
    amount: req.body.amount,
    status: 'pending',
    receiptUrl: req.body.receiptUrl || null,
    reference: req.body.reference || '',
    paidAt: req.body.paidAt || new Date(),
  };
  const [id] = await db('payments').insert(payment);
  return res.status(201).json({ id, ...payment });
});

router.get('/invoice/:paymentId', async (req, res) => {
  const payment = await db('payments').where({ id: req.params.paymentId, tenantId: req.user.id }).first();
  if (!payment) {
    return res.status(404).json({ error: 'Payment not found' });
  }
  const room = await db('rooms').where({ id: payment.roomId }).first();
  const invoiceData = {
    id: payment.id,
    tenant: req.user.name,
    email: req.user.email,
    room: room?.name || 'Unknown',
    amount: payment.amount,
    paymentType: payment.paymentType,
    paidAt: payment.paidAt,
    reference: payment.reference,
  };
  const invoiceHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"/><title>Invoice</title></head><body><h1>Invoice #${invoiceData.id}</h1><p>Tenant: ${invoiceData.tenant}</p><p>Email: ${invoiceData.email}</p><p>Room: ${invoiceData.room}</p><p>Amount: ₱${invoiceData.amount}</p><p>Payment Type: ${invoiceData.paymentType}</p><p>Paid At: ${new Date(invoiceData.paidAt).toLocaleString()}</p><p>Reference: ${invoiceData.reference}</p></body></html>`;
  res.setHeader('Content-Type', 'text/html');
  res.send(invoiceHtml);
});

module.exports = router;
