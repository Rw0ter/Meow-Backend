const express = require("express");
const db = require("../data/db");

const router = express.Router();

function pickLatestByTime(records, timeKey) {
  const sorted = [...records].sort((a, b) => {
    const bt = String(b?.[timeKey] || b?.updatedAt || "");
    const at = String(a?.[timeKey] || a?.updatedAt || "");
    return bt.localeCompare(at);
  });
  return sorted[0] || null;
}

router.get("/overview", (req, res) => {
  const userId = req.query.userId || req.user?.sub;
  const ecoCheckins = db.list("ecoCheckins").filter((item) => item.userId === userId);
  const quizAttempts = db.list("quizAttempts").filter((item) => item.userId === userId);
  const mealOrders = db.list("mealOrders").filter((item) => item.userId === userId);
  const propertyTickets = db.list("propertyTickets").filter((item) => item.userId === userId);

  const totalQuizScore = quizAttempts.reduce((sum, item) => sum + Number(item.score || 0), 0);
  const avgQuizScore = quizAttempts.length ? Number((totalQuizScore / quizAttempts.length).toFixed(2)) : 0;

  const city = String(req.query.city || "").trim();
  const environmentMetrics = db.list("environmentMetrics");
  const cityMetrics = city ? environmentMetrics.filter((item) => String(item.city) === city) : [];
  const latestMetric = pickLatestByTime(cityMetrics.length ? cityMetrics : environmentMetrics, "observedAt");
  const aqi = latestMetric ? Number(latestMetric.aqi || 0) : 0;

  const rows = {
    userId,
    quickStats: {
      aqi,
      ecoCheckins: ecoCheckins.length,
      ecoPoints: ecoCheckins.reduce((sum, item) => sum + Number(item.points || 0), 0),
      quizAttempts: quizAttempts.length,
      // `avgQuizScore` is a 0-100 percentage; UI can display it as "正确率 %".
      avgQuizScore,
      quizCorrectRate: avgQuizScore,
      openPropertyTickets: propertyTickets.filter((item) => item.status !== "已关闭").length,
      mealOrders: mealOrders.length
    },
    latestBanners: db.list("banners").slice(0, 5),
    latestArticles: db.list("articles").slice(0, 8)
  };

  return res.sendSuccess(rows, "仪表盘概览查询成功");
});

module.exports = router;
