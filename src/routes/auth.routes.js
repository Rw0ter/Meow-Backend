const express = require("express");
const db = require("../data/db");
const AppError = require("../errors/app-error");
const errorCodes = require("../constants/error-codes");
const { signToken } = require("../utils/token");
const { getPhoneCodeInfo, verifyPhoneCode } = require("../utils/phone-code");

const router = express.Router();

function sanitizeUser(user) {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
}

function buildLoginRows(user) {
  const token = signToken({
    sub: user.id,
    username: user.username,
    role: user.role,
    phoneNum: user.phoneNum
  });

  return {
    tokenType: "JWT",
    token,
    authorization: token,
    user: sanitizeUser(user)
  };
}

router.get("/phone-codes/current", (_req, res) => {
  const info = getPhoneCodeInfo();
  return res.sendSuccess(info, "验证码获取成功");
});

router.post("/phone-sessions", (req, res, next) => {
  const { phoneNum, key } = req.body || {};

  if (!/^\d{11}$/.test(String(phoneNum || ""))) {
    return next(new AppError(errorCodes.PHONE_INVALID, "手机号必须为 11 位数字", 400));
  }

  if (!/^\d{6}$/.test(String(key || "")) || !verifyPhoneCode(key)) {
    return next(new AppError(errorCodes.PHONE_CODE_INVALID, "验证码错误或已过期", 400));
  }

  let user = db.list("users").find((item) => item.phoneNum === phoneNum);
  if (!user) {
    user = db.create("users", {
      username: `phone_${phoneNum.slice(-4)}`,
      password: "",
      phoneNum,
      displayName: `手机号用户${phoneNum.slice(-4)}`,
      role: "学员",
      status: "启用"
    });
  }

  return res.sendSuccess(buildLoginRows(user), "手机号登录成功");
});

router.post("/password-sessions", (req, res, next) => {
  const { username, password } = req.body || {};

  if (username !== "test01" || password !== "123456") {
    return next(
      new AppError(errorCodes.USERNAME_PASSWORD_INVALID, "账号或密码错误", 401)
    );
  }

  const user = db.list("users").find((item) => item.username === "test01");
  return res.sendSuccess(buildLoginRows(user), "账号登录成功");
});

module.exports = router;
