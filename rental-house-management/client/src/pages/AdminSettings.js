import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminSettings() {
  const [footerText, setFooterText] = useState('');
  const [paymentMethods, setPaymentMethods] = useState({ gcash: '', paymaya: '', bank: '' });
  const [telegramToken, setTelegramToken] = useState('');
  const [telegramChatId, setTelegramChatId] = useState('');
  const [smsApiKey, setSmsApiKey] = useState('');
  const [smsSender, setSmsSender] = useState('');
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('rentalToken');

  useEffect(() => {
    axios.get('http://localhost:4000/api/visitor/settings').then((res) => {
      setFooterText(res.data.visitorFooter || '');
      setPaymentMethods(JSON.parse(res.data.paymentMethods || '{}'));
      setTelegramToken(res.data.telegramToken || '');
      setTelegramChatId(res.data.telegramChatId || '');
      setSmsApiKey(res.data.smsApiKey || '');
      setSmsSender(res.data.smsSender || '');
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('footerText', footerText);
    data.append('paymentMethods', JSON.stringify(paymentMethods));
    data.append('telegramToken', telegramToken);
    data.append('telegramChatId', telegramChatId);
    data.append('smsApiKey', smsApiKey);
    data.append('smsSender', smsSender);

    await axios.post('http://localhost:4000/api/admin/settings', data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setMessage('Settings saved');
  };

  return (
    <div className="page-card">
      <h1>Admin Settings</h1>
      <form className="form-row" onSubmit={handleSave}>
        <label>
          Footer Text
          <input className="input-field" value={footerText} onChange={(e) => setFooterText(e.target.value)} />
        </label>
        <label>
          GCash Account
          <input className="input-field" value={paymentMethods.gcash} onChange={(e) => setPaymentMethods({ ...paymentMethods, gcash: e.target.value })} />
        </label>
        <label>
          PayMaya Account
          <input className="input-field" value={paymentMethods.paymaya} onChange={(e) => setPaymentMethods({ ...paymentMethods, paymaya: e.target.value })} />
        </label>
        <label>
          Bank Account
          <input className="input-field" value={paymentMethods.bank} onChange={(e) => setPaymentMethods({ ...paymentMethods, bank: e.target.value })} />
        </label>
        <label>
          Telegram Token
          <input className="input-field" value={telegramToken} onChange={(e) => setTelegramToken(e.target.value)} />
        </label>
        <label>
          Telegram Chat ID
          <input className="input-field" value={telegramChatId} onChange={(e) => setTelegramChatId(e.target.value)} />
        </label>
        <label>
          SMS API Key
          <input className="input-field" value={smsApiKey} onChange={(e) => setSmsApiKey(e.target.value)} />
        </label>
        <label>
          SMS Sender Number
          <input className="input-field" value={smsSender} onChange={(e) => setSmsSender(e.target.value)} />
        </label>
        <button className="button" type="submit">Save Settings</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default AdminSettings;