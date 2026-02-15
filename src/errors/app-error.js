class AppError extends Error {
  constructor(code, message, status = 400, rows = null) {
    super(message);
    this.code = code;
    this.status = status;
    this.rows = rows;
  }
}

module.exports = AppError;
