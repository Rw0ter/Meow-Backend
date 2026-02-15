const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../src/app");
const db = require("../src/data/db");

test.beforeEach(() => {
  db.reset();
});

test("phone login should return bearer token in rows", async () => {
  const codeRes = await request(app)
    .get("/api/auth/phone-codes/current")
    .set("Content-Type", "application/json");

  assert.equal(codeRes.status, 200);
  assert.equal(codeRes.body.code, 200);
  assert.equal(typeof codeRes.body.rows.key, "string");
  assert.equal(typeof codeRes.body.rows.expiresInSeconds, "number");
  assert.ok(codeRes.body.rows.expiresInSeconds > 0);

  const res = await request(app)
    .post("/api/auth/phone-sessions")
    .set("Content-Type", "application/json")
    .send({
      phoneNum: "13800138000",
      key: codeRes.body.rows.key
    });

  assert.equal(res.status, 200);
  assert.equal(res.body.code, 200);
  assert.ok(res.body.rows.token);
  assert.equal(typeof res.body.rows.authorization, "string");
});

test("password login should validate fixed account", async () => {
  const failRes = await request(app)
    .post("/api/auth/password-sessions")
    .set("Content-Type", "application/json")
    .send({
      username: "wrong",
      password: "123456"
    });

  assert.equal(failRes.status, 200);
  assert.equal(failRes.body.code, 2003);

  const okRes = await request(app)
    .post("/api/auth/password-sessions")
    .set("Content-Type", "application/json")
    .send({
      username: "test01",
      password: "123456"
    });

  assert.equal(okRes.status, 200);
  assert.equal(okRes.body.code, 200);
  assert.ok(okRes.body.rows.token);
});

test("protected api should require auth header", async () => {
  const res = await request(app).get("/api/users").set("Content-Type", "application/json");
  assert.equal(res.status, 200);
  assert.equal(res.body.code, 1002);
});

test("users crud should work with unified response", async () => {
  const login = await request(app)
    .post("/api/auth/password-sessions")
    .set("Content-Type", "application/json")
    .send({
      username: "test01",
      password: "123456"
    });

  const authorization = login.body.rows.authorization;

  const createRes = await request(app)
    .post("/api/users")
    .set("Authorization", authorization)
    .set("Content-Type", "application/json")
    .send({
      username: "student_new",
      phoneNum: "13600000008",
      displayName: "Student New"
    });

  assert.equal(createRes.status, 200);
  assert.equal(createRes.body.code, 200);
  const userId = createRes.body.rows.id;

  const getRes = await request(app)
    .get(`/api/users/${userId}`)
    .set("Authorization", authorization)
    .set("Content-Type", "application/json");
  assert.equal(getRes.status, 200);
  assert.equal(getRes.body.rows.username, "student_new");
  assert.equal(typeof getRes.body.rows.password, "undefined");

  const updateRes = await request(app)
    .put(`/api/users/${userId}`)
    .set("Authorization", authorization)
    .set("Content-Type", "application/json")
    .send({
      displayName: "Updated Name",
      status: "inactive"
    });

  assert.equal(updateRes.status, 200);
  assert.equal(updateRes.body.rows.displayName, "Updated Name");

  const deleteRes = await request(app)
    .delete(`/api/users/${userId}`)
    .set("Authorization", authorization)
    .set("Content-Type", "application/json");
  assert.equal(deleteRes.status, 200);
  assert.equal(deleteRes.body.code, 200);
});

test("dashboard overview should include aqi in quickStats", async () => {
  const login = await request(app)
    .post("/api/auth/password-sessions")
    .set("Content-Type", "application/json")
    .send({
      username: "test01",
      password: "123456"
    });

  const authorization = login.body.rows.authorization;

  const res = await request(app)
    .get("/api/dashboards/overview")
    .set("Authorization", authorization)
    .set("Content-Type", "application/json");

  assert.equal(res.status, 200);
  assert.equal(res.body.code, 200);
  assert.equal(typeof res.body.rows.quickStats.aqi, "number");
});

test("write endpoints should require json or form-urlencoded content-type", async () => {
  const res = await request(app)
    .post("/api/auth/password-sessions")
    .set("Content-Type", "text/plain")
    .send("username=test01&password=123456");
  assert.equal(res.status, 200);
  assert.equal(res.body.code, 1006);
});
