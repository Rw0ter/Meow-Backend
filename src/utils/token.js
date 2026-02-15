const jwt = require("jsonwebtoken");
const { jwtSecret, tokenExpiresIn } = require("../config");

function signToken(payload) {
  return jwt.sign(payload, jwtSecret, { expiresIn: tokenExpiresIn });
}

function verifyToken(token) {
  return jwt.verify(token, jwtSecret);
}

module.exports = {
  signToken,
  verifyToken
};
