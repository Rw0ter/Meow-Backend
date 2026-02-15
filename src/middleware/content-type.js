const AppError = require("../errors/app-error");
const errorCodes = require("../constants/error-codes");

function contentTypeMiddleware(req, _res, next) {
  // GET/HEAD/OPTIONS 通常没有请求体，不强制要求 Content-Type。
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    return next();
  }

  const contentType = String(req.headers["content-type"] || "").toLowerCase();
  const isJson = contentType.startsWith("application/json");
  const isForm = contentType.startsWith("application/x-www-form-urlencoded");

  if (!isJson && !isForm) {
    return next(
      new AppError(
        errorCodes.BAD_REQUEST,
        "请求头 Content-Type 必须为 application/json 或 application/x-www-form-urlencoded",
        400
      )
    );
  }

  return next();
}

module.exports = contentTypeMiddleware;

