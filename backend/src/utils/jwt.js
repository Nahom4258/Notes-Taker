const jwt = require('jsonwebtoken');
const config = require('../config/env');

/**
 * Generate JWT token
 * @param {string} userId - User ID to encode in token
 * @returns {string} JWT token
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwtSecret, {
    expiresIn: config.jwtExpire,
  });
};

/**
 * Verify JWT token
 * @param {string} token - JWT token to verify
 * @returns {Object} Decoded token payload
 */
const verifyToken = (token) => {
  return jwt.verify(token, config.jwtSecret);
};

/**
 * Generate verification or reset token
 * @returns {string} Random token
 */
const generateRandomToken = () => {
  return require('crypto').randomBytes(32).toString('hex');
};

module.exports = {
  generateToken,
  verifyToken,
  generateRandomToken,
};
