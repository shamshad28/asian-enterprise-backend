import jwt from 'jsonwebtoken';

/**
 * Verifies the Bearer JWT token for admin-only endpoints.
 */
export const requireAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  const token = authHeader.slice(7).trim();
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({ message: 'Server JWT configuration missing' });
  }

  try {
    const decoded = jwt.verify(token, secret);
    req.admin = decoded;
    return next();
  } catch (err) {
    const message =
      err.name === 'TokenExpiredError' ? 'Session expired, please log in again' : 'Invalid token';
    return res.status(401).json({ message });
  }
};
