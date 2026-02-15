const { verifyToken } = require("../utils/token");
const AppError = require("../errors/app-error");
const errorCodes = require("../constants/error-codes");

function authMiddleware(req, _res, next) {
  const authorization = String(req.headers.authorization || "").trim();
  if (!authorization) {
    return next(
      new AppError(
        errorCodes.AUTH_HEADER_MISSING,
        "请求头缺少 Authorization，请按格式传入：Authorization: <token>",
        401
      )
    );
  }

  const token = authorization.replace(/^Bearer\s+/i, "");

  try {
    req.user = verifyToken(token);
    return next();
  } catch (_err) {
    return next(new AppError(errorCodes.TOKEN_INVALID, "token 无效或已过期", 401));
  }
}

module.exports = authMiddleware;
