const path = require("path");

// Resolve paths relative to the project, not the shell's current working directory.
const projectRoot = path.resolve(__dirname, "..", "..");

module.exports = {
  port: Number(process.env.PORT || 3000),
  jwtSecret: process.env.JWT_SECRET || "province-competition-demo-secret",
  tokenExpiresIn: process.env.TOKEN_EXPIRES_IN || "8h",
  dbFilePath: path.join(projectRoot, "storage", "database.json")
};
