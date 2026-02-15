const errorCodes = require("../constants/error-codes");

function responseMiddleware(req, res, next) {
  res.sendSuccess = (rows = null, message = "请求成功", code = errorCodes.SUCCESS, status = 200) => {
    // Always respond with HTTP 200 for AJAX compatibility; use `code` for business status.
    void status;
    res.status(200).json({ code, message, rows });
  };

  res.sendFail = (code, message, rows = null, status = 400) => {
    void status;
    res.status(200).json({ code, message, rows });
  };

  next();
}

module.exports = responseMiddleware;
