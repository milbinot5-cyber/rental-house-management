const axios = require('axios');
const { db } = require('./db');

async function getSettings() {
  const rows = await db('settings').select('*');
  return rows.reduce((acc, row) => ({ ...acc, [row.key]: row.value }), {});
}

async function sendTelegramMessage(text) {
  const settings = await getSettings();
  if (!settings.telegramToken || !settings.telegramChatId) return false;
  const url = `https://api.telegram.org/bot${settings.telegramToken}/sendMessage`;
  await axios.post(url, { chat_id: settings.telegramChatId, text });
  return true;
}

async function sendSms(text) {
  const settings = await getSettings();
  if (!settings.smsApiKey || !settings.smsSender) return false;
  const url = `https://api.semaphore.co/api/v4/messages`;
  await axios.post(url, {
    apikey: settings.smsApiKey,
    sendername: settings.smsSender,
    message: text,
    number: settings.smsSender,
  });
  return true;
}

async function sendPaymentApprovalRequest(payment) {
  const text = `Payment approval request ID ${payment.id} for tenant ${payment.tenantId}. Amount: ₱${payment.amount}. Ref: ${payment.reference}.`;
  await Promise.all([sendTelegramMessage(text), sendSms(text)]);
}

module.exports = { sendPaymentApprovalRequest };