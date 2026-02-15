module.exports = {
  // Unified response convention:
  // - code = 200 means success
  // - code != 200 means failure (see list below)
  SUCCESS: 200,

  VALIDATION_ERROR: 1001,
  AUTH_HEADER_MISSING: 1002,
  TOKEN_INVALID: 1003,
  NOT_FOUND: 1004,
  CONFLICT: 1005,
  BAD_REQUEST: 1006,
  INTERNAL_ERROR: 1007,

  PHONE_INVALID: 2001,
  PHONE_CODE_INVALID: 2002,
  USERNAME_PASSWORD_INVALID: 2003
};
