import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import { UnauthorizedError } from '../utils/errors.js';

export const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new UnauthorizedError('Not authorized, no token provided');
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      throw new UnauthorizedError('Not authorized, invalid token');
    }

    // Get user from database
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      throw new UnauthorizedError('Not authorized, user not found');
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};
