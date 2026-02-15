# 省赛 B 模块教学后端（Node.js + Express）

这是一个用于教学/训练的 Node.js 后端项目，特点是：
- 使用 Express 5 提供 REST 风格 API。
- 使用 JWT Bearer Token 鉴权。
- 使用 JSON 文件数据库（`storage/database.json`）做持久化，便于课堂演示与一键重置。
- 同仓库包含一个可选的管理端前端（`admin/`）；后端在检测到 `admin/dist` 存在时会自动托管静态资源。

本文档会详细说明：项目用了哪些框架、每个框架负责什么、如何启动、如何登录拿 token、如何调用各类接口、统一返回与错误码约定、以及数据如何存储与重置。

## 技术栈（使用的框架与库）

后端（根目录 `package.json`）：
- 运行时：Node.js（建议 `>= 18`）
- Web 框架：`express@^5.2.1`
- 跨域：`cors@^2.8.6`（`origin: true` + `credentials: true`）
- HTTP 日志：`morgan@^1.10.1`（`dev` 格式）
- JWT：`jsonwebtoken@^9.0.3`
- 开发热重载：`nodemon@^3.1.11`
- 测试：Node 内置 `node:test` + `supertest@^7.2.2`

管理端（可选，位于 `admin/`）：
- 管理端是独立前端工程；后端只负责在 `admin/dist` 存在时托管。

## 重要运行约定（先看这里）

1. HTTP 状态码基本恒为 200
- 项目为了前端 Ajax 兼容性，成功/失败通常都返回 HTTP 200。
- 是否成功请看响应体 `code`：`200` 表示业务成功，其它表示业务失败。

2. 除登录与健康检查外，所有 API 都需要 `Authorization`
允许两种写法（任选其一）：

```http
Authorization: <token>
Authorization: Bearer <token>
```

3. 写接口必须带正确的 `Content-Type`
对 `POST/PUT/DELETE` 等接口，必须是以下之一：

```http
Content-Type: application/json
Content-Type: application/x-www-form-urlencoded
```

`GET/HEAD/OPTIONS` 不强制 `Content-Type`。

## 快速开始

### 1) 安装依赖

```bash
npm install
```

### 2) 配置环境变量（可选）

示例见 `.env.example`：

```bash
PORT=3000
JWT_SECRET=province-competition-demo-secret
TOKEN_EXPIRES_IN=8h
```

你可以复制 `.env.example` 为 `.env` 并按需修改（`.env` 已在 `.gitignore` 中忽略）。

### 3) 启动后端

开发模式（推荐，自动重启）：

```bash
npm run dev
```

生产模式：

```bash
npm start
```

默认地址：
- 服务地址：`http://localhost:3000`
- API 基址：`http://localhost:3000/api`

### 4)（可选）管理端安装与构建

安装管理端依赖：

```bash
npm run admin:install
```

构建管理端：

```bash
npm run admin:build
```

当 `admin/dist` 存在时：
- 访问 `http://localhost:3000` 会显示管理端 SPA 页面
- 以 `/api` 开头的路径仍然走后端 API

也可以一条命令（注意会再次执行 `npm install`）：

```bash
npm run predev
```

## 常用命令

```bash
npm start               # 启动（生产）
npm run dev             # 启动（开发，nodemon）
npm test                # 运行测试（node --test）
npm run db:reset        # 重置 JSON 数据库为 seed
npm run admin:install    # 安装 admin 前端依赖
npm run admin:build      # 构建 admin 前端到 admin/dist
npm run admin:dev        # 启动 admin 前端开发服务器
```

## 项目结构（后端）

```text
Meow-Backend/
  src/
    server.js                    # 进程入口：监听端口
    app.js                       # 组装 express app：中间件、路由、静态托管、错误处理
    config/index.js              # 运行时配置：端口、JWT、db 文件路径
    constants/error-codes.js     # 统一错误码表（业务 code）
    data/
      db.js                      # DbService 单例
      seed.js                    # 种子数据（教学演示用）
    services/db-service.js       # JSON 文件数据库：读写、合并 seed、CRUD
    routes/
      index.js                   # /api 路由入口：health、auth、鉴权、资源路由
      auth.routes.js             # /api/auth 登录相关
      dashboards.routes.js       # /api/dashboards 仪表盘聚合接口
      resources.routes.js        # 各类资源的 CRUD 路由注册
      create-crud-router.js      # 通用 CRUD Router 工厂
    middleware/
      content-type.js            # 写接口 Content-Type 校验
      auth.js                    # JWT Bearer 鉴权
      response.js                # res.sendSuccess / res.sendFail 统一返回
      not-found.js               # 404（仍返回 HTTP 200 + code=1004）
      error-handler.js           # 全局错误处理（仍返回 HTTP 200 + code!=200）
    utils/
      token.js                   # JWT 签发/校验封装
      phone-code.js              # 手机验证码（5 分钟窗口，确定性生成）
    errors/
      app-error.js               # AppError：带 code/status/rows 的业务错误
  storage/
    database.json                # JSON 文件数据库（运行时数据）
  tests/
    api.test.js                  # node:test + supertest 的接口测试
  admin/                         # （可选）管理端前端工程
  .env.example
  package.json
  nodemon.json
```

## 配置说明（`src/config/index.js`）

配置来源：环境变量 `process.env.*`。
- `PORT`：端口，默认 `3000`
- `JWT_SECRET`：JWT 密钥，默认 `province-competition-demo-secret`
- `TOKEN_EXPIRES_IN`：token 过期时间（传给 jsonwebtoken 的 `expiresIn`），默认 `8h`
- 数据库文件路径：固定为 `storage/database.json`

## 统一返回格式与错误码

所有接口响应体结构统一：

```json
{
  "code": 200,
  "message": "请求成功",
  "rows": {}
}
```

错误码定义在 `src/constants/error-codes.js`：
- `200`：成功
- `1001`：参数校验失败
- `1002`：缺少 `Authorization`
- `1003`：token 无效或过期
- `1004`：资源不存在
- `1005`：冲突（唯一字段重复）
- `1006`：请求不合法（例如 Content-Type 不符合要求）
- `1007`：服务器内部错误
- `2001`：手机号格式非法
- `2002`：手机验证码错误或过期
- `2003`：账号密码错误（固定账号登录）

## 鉴权（JWT Bearer Token）

### 1) 手机号验证码登录

先取当前验证码：

```bash
curl -s http://localhost:3000/api/auth/phone-codes/current
```

再用手机号 + 验证码登录（不存在该手机号用户会自动创建）：

```bash
curl -s -X POST http://localhost:3000/api/auth/phone-sessions \
  -H "Content-Type: application/json" \
  -d '{"phoneNum":"13800138000","key":"123456"}'
```

登录成功返回：
- `rows.token`：JWT token
- `rows.authorization`：可直接用于 `Authorization` 请求头的字符串（等同 token）
- `rows.user`：用户信息（已去除 `password`）

验证码机制（`src/utils/phone-code.js`）：
- 以 5 分钟为窗口，同一窗口内验证码固定不变
- 验证码由 `JWT_SECRET` 派生，因此不同 `JWT_SECRET` 会导致验证码不同

### 2) 固定账号密码登录（教学用）

该接口只接受固定账号：
- `username = test01`
- `password = 123456`

```bash
curl -s -X POST http://localhost:3000/api/auth/password-sessions \
  -H "Content-Type: application/json" \
  -d '{"username":"test01","password":"123456"}'
```

### 3) 调用受保护接口

```bash
curl -s http://localhost:3000/api/users \
  -H "Authorization: <token>" \
  -H "Content-Type: application/json"
```

## Content-Type 要求

对写接口（例如 `POST/PUT/DELETE`）：
- 必须设置 `Content-Type: application/json` 或 `application/x-www-form-urlencoded`
- 否则会返回 `code=1006`

## 数据存储（JSON 文件数据库）

数据文件：`storage/database.json`

实现：`src/services/db-service.js`
- 启动时会确保文件存在，不存在则用 `src/data/seed.js` 写入初始数据
- 每次读集合前会检测文件内容是否被外部修改（基于内容 SHA1 hash），如有修改会自动 reload
- seed 与持久化数据会做“可预测合并”（同 `id` 持久化优先；seed 用于补齐缺失字段与补齐缺失记录）
- `create/update/remove` 会立即写回 `database.json`

重置数据库为 seed：

```bash
npm run db:reset
```

## API 总览

API 基址：`/api`

无需登录：
- `GET /api/health` 健康检查
- `GET /api/auth/phone-codes/current` 获取当前手机验证码
- `POST /api/auth/phone-sessions` 手机号验证码登录
- `POST /api/auth/password-sessions` 固定账号密码登录

需要登录（必须带 `Authorization`）：
- `GET /api/dashboards/overview` 仪表盘聚合数据
- 资源 CRUD（见“资源 CRUD 规则”和“资源清单”）

## 资源 CRUD 规则（通用）

所有资源路由来自 `src/routes/create-crud-router.js`，行为一致。

列表查询：`GET /api/<resource>`
- 分页：`page`（默认 1）、`pageSize`（默认 10，最大 200）
- 搜索：`keyword`（对该资源配置的 `searchFields` 做包含匹配，大小写不敏感）
- 过滤：对该资源配置的 `filterFields`，在 query 上直传同名参数即可

详情：`GET /api/<resource>/:id`
- 不存在：`code=1004`

创建：`POST /api/<resource>`
- 必填字段校验：`requiredFields`，失败 `code=1001`
- 唯一字段校验：`uniqueFields`，冲突 `code=1005`
- 资源可配置 `beforeCreate` 做默认值/派生字段

更新：`PUT /api/<resource>/:id`
- 不存在：`code=1004`
- 唯一字段校验：`uniqueFields`
- 资源可配置 `beforeUpdate` 锁定字段不可改

删除：`DELETE /api/<resource>/:id`
- 不存在：`code=1004`

## 资源清单（全部 CRUD 路径）

下面这些资源都具备：列表、详情、创建、更新、删除（`GET/POST/PUT/DELETE`）。

| 路径（相对 `/api`） | 资源含义 | 关键规则/字段说明 |
| --- | --- | --- |
| `/users` | 用户 | `username/phoneNum` 唯一；默认 `password=123456`；返回隐藏 `password` |
| `/banners` | 轮播图 | 必填：`title,imageUrl`；可按 `scene` 过滤 |
| `/articles` | 资讯 | 必填：`title,summary`；可按 `scene,source` 过滤 |
| `/garbage-items` | 垃圾分类词条 | 必填：`name,category`；可按 `category` 过滤 |
| `/garbage-search-histories` | 垃圾搜索记录 | `POST` 默认填 `userId`（来自 token） |
| `/eco-checkins` | 环保打卡 | `POST` 默认 `points=5` 且默认填 `userId` |
| `/quiz-questions` | 问答题目 | 必填：`question,options,answer` |
| `/quiz-attempts` | 问答记录 | `POST` 自动计算 `totalQuestions/correctCount/score` 且默认填 `userId` |
| `/environment-metrics` | 环境指标 | 必填：`city,aqi,pm25`；可按 `city,qualityLevel` 过滤 |
| `/property-tickets` | 物业工单 | 必填：`title,description`；默认填 `userId`；可按 `status/priority/category` 等过滤 |
| `/community-activities` | 社区活动 | 必填：`title,startAt`；可按 `status` 过滤 |
| `/activity-enrollments` | 活动报名 | 必填：`activityId`；同一用户同一活动会冲突（内部 `enrollmentKey` 唯一，响应隐藏该字段） |
| `/neighbor-posts` | 邻里动态 | 必填：`title,content`；默认 `likes=0`；默认填 `userId` |
| `/post-comments` | 动态评论 | 必填：`postId,content`；默认填 `userId` |
| `/parking-slots` | 共享车位 | 必填：`code,location,pricePerHour`；可按 `ownerUserId,status` 过滤 |
| `/parking-reservations` | 车位预约 | 必填：`slotId,startAt,endAt`；默认填 `userId`；默认 `status=已预约` |
| `/shared-items` | 共享物品 | 必填：`name,category`；默认 `ownerUserId=req.user.sub`；默认 `status=可借用` |
| `/item-borrowings` | 物品借用 | 必填：`itemId,borrowAt`；默认 `borrowerUserId=req.user.sub`；默认 `status=借用中` |
| `/medication-reminders` | 用药提醒 | 必填：`medicineName,remindAt`；默认填 `userId`；默认 `status=启用` |
| `/health-reports` | 健康报告 | 必填：`reportDate`；默认填 `userId` |
| `/meal-menus` | 助餐菜单 | 必填：`title,price`；可按 `available` 过滤 |
| `/meal-orders` | 助餐订单 | 必填：`menuId,quantity`；默认填 `userId`；默认 `quantity=1`；默认 `status=已下单` |
| `/health-courses` | 健康课程 | 必填：`title,startAt` |
| `/course-enrollments` | 课程报名 | 必填：`courseId`；同一用户同一课程会冲突（内部 `enrollmentKey` 唯一，响应隐藏该字段） |
| `/sos-contacts` | SOS 联系人 | 必填：`name,phoneNum`；默认填 `userId`；可按 `relation` 过滤 |

## 仪表盘接口（`GET /api/dashboards/overview`）

Query 参数：
- `userId`（可选）：不传默认取 token 里的 `sub`
- `city`（可选）：用于筛选环境指标，不传则取全量最新一条

返回 `rows` 包含：
- `quickStats`：AQI、打卡次数、积分、问答均分、工单数、助餐订单数等
- `latestBanners`：轮播图前 5 条
- `latestArticles`：资讯前 8 条

## cURL 示例（从登录到 CRUD）

1) 登录（固定账号）

```bash
curl -s -X POST http://localhost:3000/api/auth/password-sessions \
  -H "Content-Type: application/json" \
  -d '{"username":"test01","password":"123456"}'
```

2) 复制返回的 `rows.authorization` 作为 token，然后调用受保护接口

```bash
curl -s http://localhost:3000/api/users \
  -H "Authorization: <token>" \
  -H "Content-Type: application/json"
```

3) 创建用户

```bash
curl -s -X POST http://localhost:3000/api/users \
  -H "Authorization: <token>" \
  -H "Content-Type: application/json" \
  -d '{"username":"student_new","phoneNum":"13600000008","displayName":"Student New"}'
```

4) 分页 + keyword 查询

```bash
curl -s "http://localhost:3000/api/users?page=1&pageSize=10&keyword=test" \
  -H "Authorization: <token>" \
  -H "Content-Type: application/json"
```

## 测试

运行：

```bash
npm test
```

测试文件：`tests/api.test.js`，覆盖点包括：
- 手机验证码登录流程
- 固定账号密码登录校验
- 鉴权缺失时的错误码
- 用户 CRUD 与隐藏字段
- 仪表盘接口关键字段
- 写接口 Content-Type 校验

## 排障指南

1) 看到 HTTP 200 但感觉“失败”
- 请看响应体 `code`，只有 `200` 才表示成功。

2) `code=1002` 缺少 Authorization
- 确保请求头：`Authorization: <token>` 或 `Authorization: Bearer <token>`。

3) `code=1006` Content-Type 错误
- 确保写接口使用 `application/json` 或 `application/x-www-form-urlencoded`。

4) 想恢复干净数据
- 执行 `npm run db:reset`，会把 `storage/database.json` 重置回 `src/data/seed.js`。
