const jwt = require('jsonwebtoken');
const { db } = require('../utils/db');

const JWT_SECRET = process.env.JWT_SECRET || 'rental-secret';

function authMiddleware(role) {
  return async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Missing authorization header' });
    }
    const token = authHeader.replace('Bearer ', '');
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      const user = await db('users').where({ id: payload.id }).first();
      if (!user || user.role !== role) {
        return res.status(403).json({ error: 'Access denied' });
      }
      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  };
}

module.exports = { authMiddleware };
