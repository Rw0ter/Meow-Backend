const express = require("express");
const db = require("../data/db");
const createCrudRouter = require("./create-crud-router");

const router = express.Router();

function withDefaultUserId(payload, req) {
  if (!payload.userId && req.user?.sub) {
    return { ...payload, userId: req.user.sub };
  }
  return payload;
}

const resources = [
  {
    path: "/users",
    config: {
      collection: "users",
      label: "用户",
      searchFields: ["username", "displayName", "phoneNum"],
      filterFields: ["role", "status"],
      requiredFields: ["username", "phoneNum"],
      uniqueFields: ["username", "phoneNum"],
      hiddenFields: ["password"],
      beforeCreate: (payload) => ({
        ...payload,
        password: payload.password || "123456",
        role: payload.role || "学员",
        status: payload.status || "启用"
      })
    }
  },
  {
    path: "/banners",
    config: {
      collection: "banners",
      label: "轮播图",
      searchFields: ["title", "scene"],
      filterFields: ["scene"],
      requiredFields: ["title", "imageUrl"]
    }
  },
  {
    path: "/articles",
    config: {
      collection: "articles",
      label: "资讯",
      searchFields: ["title", "summary", "source"],
      filterFields: ["scene", "source"],
      requiredFields: ["title", "summary"]
    }
  },
  {
    path: "/garbage-items",
    config: {
      collection: "garbageItems",
      label: "垃圾分类词条",
      searchFields: ["name", "category", "suggestion", "details"],
      filterFields: ["category"],
      requiredFields: ["name", "category"]
    }
  },
  {
    path: "/garbage-search-histories",
    config: {
      collection: "garbageSearchHistories",
      label: "垃圾搜索记录",
      searchFields: ["keyword", "category", "resultName"],
      filterFields: ["userId", "category"],
      requiredFields: ["keyword", "resultName"],
      beforeCreate: withDefaultUserId
    }
  },
  {
    path: "/eco-checkins",
    config: {
      collection: "ecoCheckins",
      label: "环保打卡",
      searchFields: ["action", "note"],
      filterFields: ["userId", "date"],
      requiredFields: ["action", "date"],
      beforeCreate: (payload, req) => ({ ...withDefaultUserId(payload, req), points: payload.points || 5 })
    }
  },
  {
    path: "/quiz-questions",
    config: {
      collection: "quizQuestions",
      label: "问答题目",
      searchFields: ["question", "answer", "explanation"],
      requiredFields: ["question", "options", "answer"]
    }
  },
  {
    path: "/quiz-attempts",
    config: {
      collection: "quizAttempts",
      label: "问答记录",
      filterFields: ["userId"],
      requiredFields: ["answers"],
      beforeCreate: (payload, req) => {
        const normalized = withDefaultUserId(payload, req);
        const answers = Array.isArray(normalized.answers) ? normalized.answers : [];
        const questions = db.list("quizQuestions");
        const total = questions.length;

        let correct = 0;
        answers.forEach((item) => {
          const q = questions.find((question) => question.id === item.questionId);
          if (q && String(q.answer) === String(item.answer)) {
            correct += 1;
          }
        });

        const score = total ? Math.round((correct / total) * 100) : 0;

        return {
          ...normalized,
          totalQuestions: total,
          correctCount: correct,
          score
        };
      }
    }
  },
  {
    path: "/environment-metrics",
    config: {
      collection: "environmentMetrics",
      label: "环境指标",
      searchFields: ["city", "qualityLevel"],
      filterFields: ["city", "qualityLevel"],
      requiredFields: ["city", "aqi", "pm25"]
    }
  },
  {
    path: "/property-tickets",
    config: {
      collection: "propertyTickets",
      label: "物业工单",
      searchFields: ["title", "description", "category", "status"],
      filterFields: ["userId", "status", "priority", "category"],
      requiredFields: ["title", "description"],
      beforeCreate: withDefaultUserId
    }
  },
  {
    path: "/community-activities",
    config: {
      collection: "communityActivities",
      label: "社区活动",
      searchFields: ["title", "location", "status"],
      filterFields: ["status"],
      requiredFields: ["title", "startAt"]
    }
  },
  {
    path: "/activity-enrollments",
    config: {
      collection: "activityEnrollments",
      label: "活动报名",
      filterFields: ["userId", "activityId", "status"],
      requiredFields: ["activityId"],
      uniqueFields: ["enrollmentKey"],
      hiddenFields: ["enrollmentKey"],
      beforeCreate: (payload, req) => {
        const normalized = withDefaultUserId(payload, req);
        return {
          ...normalized,
          status: normalized.status || "已报名",
          enrollmentKey: `${normalized.activityId}::${normalized.userId}`
        };
      },
      beforeUpdate: (payload, existing) => ({ ...payload, enrollmentKey: existing.enrollmentKey })
    }
  },
  {
    path: "/neighbor-posts",
    config: {
      collection: "neighborPosts",
      label: "邻里动态",
      searchFields: ["title", "content"],
      filterFields: ["userId"],
      requiredFields: ["title", "content"],
      beforeCreate: (payload, req) => ({ ...withDefaultUserId(payload, req), likes: payload.likes || 0 })
    }
  },
  {
    path: "/post-comments",
    config: {
      collection: "postComments",
      label: "动态评论",
      searchFields: ["content"],
      filterFields: ["postId", "userId"],
      requiredFields: ["postId", "content"],
      beforeCreate: withDefaultUserId
    }
  },
  {
    path: "/parking-slots",
    config: {
      collection: "parkingSlots",
      label: "共享车位",
      searchFields: ["code", "location", "status"],
      filterFields: ["ownerUserId", "status"],
      requiredFields: ["code", "location", "pricePerHour"]
    }
  },
  {
    path: "/parking-reservations",
    config: {
      collection: "parkingReservations",
      label: "车位预约",
      filterFields: ["slotId", "userId", "status"],
      requiredFields: ["slotId", "startAt", "endAt"],
      beforeCreate: (payload, req) => ({ ...withDefaultUserId(payload, req), status: payload.status || "已预约" })
    }
  },
  {
    path: "/shared-items",
    config: {
      collection: "sharedItems",
      label: "共享物品",
      searchFields: ["name", "category", "status"],
      filterFields: ["ownerUserId", "status", "category"],
      requiredFields: ["name", "category"],
      beforeCreate: (payload, req) => ({
        ...payload,
        ownerUserId: payload.ownerUserId || req.user?.sub,
        status: payload.status || "可借用"
      })
    }
  },
  {
    path: "/item-borrowings",
    config: {
      collection: "itemBorrowings",
      label: "物品借用",
      filterFields: ["itemId", "borrowerUserId", "status"],
      requiredFields: ["itemId", "borrowAt"],
      beforeCreate: (payload, req) => ({
        ...payload,
        borrowerUserId: payload.borrowerUserId || req.user?.sub,
        status: payload.status || "借用中"
      })
    }
  },
  {
    path: "/medication-reminders",
    config: {
      collection: "medicationReminders",
      label: "用药提醒",
      searchFields: ["medicineName", "dosage", "frequency", "status"],
      filterFields: ["userId", "status"],
      requiredFields: ["medicineName", "remindAt"],
      beforeCreate: (payload, req) => ({ ...withDefaultUserId(payload, req), status: payload.status || "启用" })
    }
  },
  {
    path: "/health-reports",
    config: {
      collection: "healthReports",
      label: "健康报告",
      filterFields: ["userId", "reportDate"],
      requiredFields: ["reportDate"],
      beforeCreate: withDefaultUserId
    }
  },
  {
    path: "/meal-menus",
    config: {
      collection: "mealMenus",
      label: "助餐菜单",
      searchFields: ["title", "description"],
      filterFields: ["available"],
      requiredFields: ["title", "price"]
    }
  },
  {
    path: "/meal-orders",
    config: {
      collection: "mealOrders",
      label: "助餐订单",
      filterFields: ["userId", "menuId", "status"],
      requiredFields: ["menuId", "quantity"],
      beforeCreate: (payload, req) => ({
        ...withDefaultUserId(payload, req),
        quantity: Number(payload.quantity || 1),
        status: payload.status || "已下单"
      })
    }
  },
  {
    path: "/health-courses",
    config: {
      collection: "healthCourses",
      label: "健康课程",
      searchFields: ["title", "instructor"],
      requiredFields: ["title", "startAt"]
    }
  },
  {
    path: "/course-enrollments",
    config: {
      collection: "courseEnrollments",
      label: "课程报名",
      filterFields: ["userId", "courseId", "status"],
      requiredFields: ["courseId"],
      uniqueFields: ["enrollmentKey"],
      hiddenFields: ["enrollmentKey"],
      beforeCreate: (payload, req) => {
        const normalized = withDefaultUserId(payload, req);
        return {
          ...normalized,
          status: normalized.status || "已报名",
          enrollmentKey: `${normalized.courseId}::${normalized.userId}`
        };
      },
      beforeUpdate: (payload, existing) => ({ ...payload, enrollmentKey: existing.enrollmentKey })
    }
  },
  {
    path: "/sos-contacts",
    config: {
      collection: "sosContacts",
      label: "SOS联系人",
      searchFields: ["name", "phoneNum", "relation"],
      filterFields: ["userId", "relation"],
      requiredFields: ["name", "phoneNum"],
      beforeCreate: withDefaultUserId
    }
  }
];

resources.forEach((resource) => {
  router.use(resource.path, createCrudRouter(resource.config));
});

module.exports = router;

