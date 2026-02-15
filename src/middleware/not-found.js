const errorCodes = require("../constants/error-codes");

function notFoundMiddleware(_req, res, _next) {
  res.status(200).json({
    code: errorCodes.NOT_FOUND,
    message: "资源不存在",
    rows: null
  });
}

module.exports = notFoundMiddleware;
