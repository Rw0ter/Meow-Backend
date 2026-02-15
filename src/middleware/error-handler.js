const AppError = require("../errors/app-error");

const errorCodes = require("../constants/error-codes");

function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    // Always return HTTP 200; clients should check `code` for business success/failure.
    return res.status(200).json({
      code: err.code,
      message: err.message,
      rows: err.rows
    });
  }

  return res.status(200).json({
    code: errorCodes.INTERNAL_ERROR,
    message: "服务器内部错误",
    rows: null
  });
}

module.exports = errorHandler;
