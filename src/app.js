const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const fs = require("fs");
const path = require("path");

const responseMiddleware = require("./middleware/response");
const errorHandler = require("./middleware/error-handler");
const notFoundMiddleware = require("./middleware/not-found");
const apiRoutes = require("./routes");

const app = express();

// Resolve paths relative to the project, not the shell's current working directory.
const projectRoot = path.resolve(__dirname, "..");

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use(morgan("dev"));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(responseMiddleware);

app.use("/api", apiRoutes);

const adminDistPath = path.join(projectRoot, "admin", "dist");
if (fs.existsSync(adminDistPath)) {
  app.use(express.static(adminDistPath));
  app.get(/^\/(?!api(?:\/|$)).*/, (_req, res) => {
    res.sendFile(path.join(adminDistPath, "index.html"));
  });
}

app.use(notFoundMiddleware);
app.use(errorHandler);

module.exports = app;
