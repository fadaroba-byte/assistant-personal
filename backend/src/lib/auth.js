import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

export function authMiddleware(req, res, next){
  const h = req.headers.authorization;
  if(!h) return res.status(401).json({ error: 'Missing Authorization header' });
  const parts = h.split(' ');
  if(parts.length !== 2) return res.status(401).json({ error: 'Invalid Authorization header' });
  const token = parts[1];
  try{
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.userId;
    next();
  } catch(err){
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
