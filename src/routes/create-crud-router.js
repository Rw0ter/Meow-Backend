const express = require("express");
const db = require("../data/db");
const AppError = require("../errors/app-error");
const errorCodes = require("../constants/error-codes");

function toPositiveNumber(value, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) {
    return fallback;
  }
  return num;
}

function sanitizeRecord(record, hiddenFields = []) {
  if (!record) return record;
  const cloned = { ...record };
  hiddenFields.forEach((field) => {
    delete cloned[field];
  });
  return cloned;
}

function createCrudRouter(options) {
  const {
    collection,
    label,
    searchFields = [],
    filterFields = [],
    requiredFields = [],
    uniqueFields = [],
    hiddenFields = [],
    beforeCreate,
    beforeUpdate,
    afterCreate,
    afterUpdate,
    afterDelete
  } = options;

  const router = express.Router();

  router.get("/", (req, res) => {
    const page = toPositiveNumber(req.query.page, 1);
    const pageSize = Math.min(toPositiveNumber(req.query.pageSize, 10), 200);
    const keyword = String(req.query.keyword || "").trim().toLowerCase();

    let records = db.list(collection);

    if (keyword && searchFields.length) {
      records = records.filter((item) =>
        searchFields.some((field) => String(item[field] || "").toLowerCase().includes(keyword))
      );
    }

    filterFields.forEach((field) => {
      if (typeof req.query[field] !== "undefined") {
        const target = String(req.query[field]);
        records = records.filter((item) => String(item[field]) === target);
      }
    });

    records.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));

    const total = records.length;
    const start = (page - 1) * pageSize;
    const items = records.slice(start, start + pageSize).map((item) => sanitizeRecord(item, hiddenFields));

    return res.sendSuccess({ items, total, page, pageSize }, `${label}列表查询成功`);
  });

  router.get("/:id", (req, res, next) => {
    const record = db.findById(collection, req.params.id);
    if (!record) {
      return next(new AppError(errorCodes.NOT_FOUND, `${label}不存在`, 404));
    }
    return res.sendSuccess(sanitizeRecord(record, hiddenFields), `${label}详情查询成功`);
  });

  router.post("/", (req, res, next) => {
    const payload = { ...req.body };

    for (const field of requiredFields) {
      if (typeof payload[field] === "undefined" || payload[field] === "") {
        return next(new AppError(errorCodes.VALIDATION_ERROR, `${field}为必填项`, 400));
      }
    }

    const collectionData = db.list(collection);
    for (const field of uniqueFields) {
      if (
        typeof payload[field] !== "undefined" &&
        collectionData.some((item) => String(item[field]) === String(payload[field]))
      ) {
        return next(new AppError(errorCodes.CONFLICT, `${field}已存在`, 409));
      }
    }

    const normalizedPayload = typeof beforeCreate === "function" ? beforeCreate(payload, req) : payload;
    const created = db.create(collection, normalizedPayload);
    if (typeof afterCreate === "function") {
      afterCreate(created, req);
    }

    return res.sendSuccess(sanitizeRecord(created, hiddenFields), `${label}创建成功`, errorCodes.SUCCESS, 201);
  });

  router.put("/:id", (req, res, next) => {
    const existing = db.findById(collection, req.params.id);
    if (!existing) {
      return next(new AppError(errorCodes.NOT_FOUND, `${label}不存在`, 404));
    }

    const payload = { ...req.body };

    const collectionData = db.list(collection).filter((item) => item.id !== req.params.id);
    for (const field of uniqueFields) {
      if (
        typeof payload[field] !== "undefined" &&
        collectionData.some((item) => String(item[field]) === String(payload[field]))
      ) {
        return next(new AppError(errorCodes.CONFLICT, `${field}已存在`, 409));
      }
    }

    const normalizedPayload = typeof beforeUpdate === "function" ? beforeUpdate(payload, existing, req) : payload;
    const updated = db.update(collection, req.params.id, normalizedPayload);

    if (typeof afterUpdate === "function") {
      afterUpdate(updated, req);
    }

    return res.sendSuccess(sanitizeRecord(updated, hiddenFields), `${label}更新成功`);
  });

  router.delete("/:id", (req, res, next) => {
    const removed = db.remove(collection, req.params.id);
    if (!removed) {
      return next(new AppError(errorCodes.NOT_FOUND, `${label}不存在`, 404));
    }

    if (typeof afterDelete === "function") {
      afterDelete(removed, req);
    }

    return res.sendSuccess(sanitizeRecord(removed, hiddenFields), `${label}删除成功`);
  });

  return router;
}

module.exports = createCrudRouter;
