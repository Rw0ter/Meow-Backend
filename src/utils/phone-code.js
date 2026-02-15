const crypto = require("crypto");
const { jwtSecret } = require("../config");

const PHONE_CODE_TTL_MS = 5 * 60 * 1000;

function buildKeyForWindow(windowIndex) {
  // Deterministic 6-digit code per 5-min window (stable across restarts).
  const digest = crypto
    .createHash("sha256")
    .update(`${jwtSecret}:phone-code:${windowIndex}`)
    .digest("hex");
  const n = parseInt(digest.slice(0, 8), 16) % 1000000;
  return String(n).padStart(6, "0");
}

function getPhoneCodeInfo(nowMs = Date.now()) {
  const windowIndex = Math.floor(nowMs / PHONE_CODE_TTL_MS);
  const windowStartMs = windowIndex * PHONE_CODE_TTL_MS;
  const expiresAtMs = windowStartMs + PHONE_CODE_TTL_MS;

  return {
    key: buildKeyForWindow(windowIndex),
    expiresAt: new Date(expiresAtMs).toISOString(),
    expiresInSeconds: Math.max(0, Math.ceil((expiresAtMs - nowMs) / 1000)),
  };
}

function verifyPhoneCode(inputKey, nowMs = Date.now()) {
  const expected = getPhoneCodeInfo(nowMs).key;
  return String(inputKey || "") === expected;
}

module.exports = {
  PHONE_CODE_TTL_MS,
  getPhoneCodeInfo,
  verifyPhoneCode,
};

