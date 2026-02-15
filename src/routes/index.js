const express = require("express");
const authMiddleware = require("../middleware/auth");
const contentTypeMiddleware = require("../middleware/content-type");
const authRoutes = require("./auth.routes");
const dashboardRoutes = require("./dashboards.routes");
const resourcesRoutes = require("./resources.routes");

const router = express.Router();

router.use(contentTypeMiddleware);

router.get("/health", (req, res) => {
  res.sendSuccess({ serverTime: new Date().toISOString() }, "服务运行正常");
});

router.use("/auth", authRoutes);
router.use(authMiddleware);
router.use("/dashboards", dashboardRoutes);
router.use(resourcesRoutes);

module.exports = router;
