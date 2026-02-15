export type ParamDoc = {
  name: string;
  type: string;
  required: boolean;
  description: string;
  example?: string;
};

export type FieldDoc = {
  name: string;
  type: string;
  description: string;
};

export type FailureExample = {
  title: string;
  payload: Record<string, unknown>;
};

export type EndpointDoc = {
  id: string;
  category: string;
  title: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  summary: string;
  authRequired: boolean;
  headers: ParamDoc[];
  query: ParamDoc[];
  body: ParamDoc[];
  requestExample: Record<string, unknown> | null;
  successExample: Record<string, unknown>;
  failureExamples: FailureExample[];
  responseFields: FieldDoc[];
};

type ResourceSpec = {
  key: string;
  label: string;
  category: string;
  requiredFields: string[];
  searchFields?: string[];
  filterFields?: string[];
  createExample: Record<string, unknown>;
};

const HEADER_AUTH: ParamDoc = {
  name: "Authorization",
  type: "string",
  required: true,
  description: "登录返回的 token，直接传 token 字符串",
  example: "<token>",
};

const HEADER_JSON: ParamDoc = {
  name: "Content-Type",
  type: "string",
  required: true,
  description: "写操作必须是 application/json",
  example: "application/json",
};

const READ_HEADERS = [HEADER_AUTH];
const WRITE_HEADERS = [HEADER_AUTH, HEADER_JSON];

const COMMON_READ_FAILS: FailureExample[] = [
  {
    title: "缺少 Authorization",
    payload: {
      code: 1002,
      message: "请求头缺少 Authorization，请按格式传入：Authorization: <token>",
      rows: null,
    },
  },
  {
    title: "token 无效",
    payload: {
      code: 1003,
      message: "token 无效或已过期",
      rows: null,
    },
  },
];

const COMMON_WRITE_FAILS: FailureExample[] = [
  ...COMMON_READ_FAILS,
  {
    title: "缺少 Content-Type",
    payload: {
      code: 1006,
      message: "请求头 Content-Type 必须为 application/json",
      rows: null,
    },
  },
];

const RESOURCE_SPECS: ResourceSpec[] = [
  { key: "users", label: "用户", category: "基础管理", requiredFields: ["username", "phoneNum"], searchFields: ["username", "displayName", "phoneNum"], filterFields: ["role", "status"], createExample: { username: "student_new", phoneNum: "13600000008", displayName: "新用户", role: "学员", status: "启用" } },
  { key: "banners", label: "轮播图", category: "基础管理", requiredFields: ["title", "imageUrl"], searchFields: ["title", "scene"], filterFields: ["scene"], createExample: { title: "活动轮播图", imageUrl: "https://example.com/banner.jpg", linkUrl: "/pages/activity", scene: "环保" } },
  { key: "articles", label: "资讯", category: "基础管理", requiredFields: ["title", "summary"], searchFields: ["title", "summary", "source"], filterFields: ["scene", "source"], createExample: { title: "社区治理资讯", summary: "用于教学演示的摘要", source: "平台编辑", scene: "社区" } },

  { key: "garbage-items", label: "垃圾分类词条", category: "环保模块", requiredFields: ["name", "category"], searchFields: ["name", "category"], filterFields: ["category"], createExample: { name: "电池", category: "有害垃圾", suggestion: "投入有害垃圾回收点" } },
  { key: "garbage-search-histories", label: "垃圾搜索记录", category: "环保模块", requiredFields: ["keyword", "resultName"], searchFields: ["keyword", "resultName"], filterFields: ["userId", "category"], createExample: { keyword: "电池", resultName: "电池", category: "有害垃圾" } },
  { key: "eco-checkins", label: "环保打卡", category: "环保模块", requiredFields: ["action", "date"], searchFields: ["action", "note"], filterFields: ["userId", "date"], createExample: { action: "绿色通勤", date: "2026-02-13", note: "骑行上学", points: 10 } },
  { key: "quiz-questions", label: "问答题库", category: "环保模块", requiredFields: ["question", "options", "answer"], createExample: { question: "废旧电池属于哪类垃圾？", options: ["可回收物", "有害垃圾", "其他垃圾"], answer: "有害垃圾" } },
  { key: "quiz-attempts", label: "问答记录", category: "环保模块", requiredFields: ["answers"], filterFields: ["userId"], createExample: { answers: [{ questionId: "qq_1", answer: "有害垃圾" }] } },
  { key: "environment-metrics", label: "环境指标", category: "环保模块", requiredFields: ["city", "aqi", "pm25"], searchFields: ["city", "qualityLevel"], filterFields: ["city", "qualityLevel"], createExample: { city: "广州", aqi: 72, pm25: 36, qualityLevel: "良" } },

  { key: "property-tickets", label: "物业工单", category: "社区模块", requiredFields: ["title", "description"], searchFields: ["title", "description"], filterFields: ["userId", "status"], createExample: { title: "楼道灯不亮", description: "3 栋 2 层灯损坏", status: "待处理" } },
  { key: "community-activities", label: "社区活动", category: "社区模块", requiredFields: ["title", "startAt"], searchFields: ["title", "location"], filterFields: ["status"], createExample: { title: "周末义诊", location: "社区服务中心", startAt: "2026-03-01T09:00:00.000Z", status: "已发布" } },
  { key: "activity-enrollments", label: "活动报名", category: "社区模块", requiredFields: ["activityId"], filterFields: ["userId", "activityId", "status"], createExample: { activityId: "ca_1", status: "已报名" } },
  { key: "neighbor-posts", label: "邻里动态", category: "社区模块", requiredFields: ["title", "content"], searchFields: ["title", "content"], filterFields: ["userId"], createExample: { title: "寻物启事", content: "2 栋附近遗失雨伞", tags: ["失物招领"] } },
  { key: "post-comments", label: "动态评论", category: "社区模块", requiredFields: ["postId", "content"], filterFields: ["postId", "userId"], createExample: { postId: "np_1", content: "可以联系物业登记" } },

  { key: "parking-slots", label: "共享车位", category: "共享模块", requiredFields: ["code", "location", "pricePerHour"], searchFields: ["code", "location"], filterFields: ["ownerUserId", "status"], createExample: { code: "A-209", location: "B2 区", pricePerHour: 8, status: "可用" } },
  { key: "parking-reservations", label: "车位预约", category: "共享模块", requiredFields: ["slotId", "startAt", "endAt"], filterFields: ["slotId", "userId", "status"], createExample: { slotId: "ps_1", startAt: "2026-02-13T10:00:00.000Z", endAt: "2026-02-13T12:00:00.000Z", status: "已预约" } },
  { key: "shared-items", label: "共享物品", category: "共享模块", requiredFields: ["name", "category"], searchFields: ["name", "category"], filterFields: ["ownerUserId", "status"], createExample: { name: "电钻", category: "工具", deposit: 120, status: "可借用" } },
  { key: "item-borrowings", label: "物品借用", category: "共享模块", requiredFields: ["itemId", "borrowAt"], filterFields: ["itemId", "borrowerUserId", "status"], createExample: { itemId: "si_1", borrowAt: "2026-02-13T09:00:00.000Z", status: "借用中" } },

  { key: "medication-reminders", label: "用药提醒", category: "养老健康", requiredFields: ["medicineName", "remindAt"], searchFields: ["medicineName", "status"], filterFields: ["userId", "status"], createExample: { medicineName: "维生素D", remindAt: "08:30", dosage: "1片", status: "启用" } },
  { key: "health-reports", label: "健康报告", category: "养老健康", requiredFields: ["reportDate"], filterFields: ["userId", "reportDate"], createExample: { reportDate: "2026-02-13", heartRate: 72, bloodPressure: "120/80", bloodOxygen: 98 } },
  { key: "meal-menus", label: "助餐菜单", category: "养老健康", requiredFields: ["title", "price"], searchFields: ["title"], filterFields: ["available"], createExample: { title: "长者轻食午餐", price: 24, calories: 500, available: true } },
  { key: "meal-orders", label: "助餐订单", category: "养老健康", requiredFields: ["menuId", "quantity"], filterFields: ["userId", "menuId", "status"], createExample: { menuId: "mm_1", quantity: 1, status: "已下单" } },
  { key: "health-courses", label: "健康课程", category: "养老健康", requiredFields: ["title", "startAt"], searchFields: ["title", "instructor"], createExample: { title: "居家防跌倒课程", instructor: "林护士", startAt: "2026-03-01T15:00:00.000Z" } },
  { key: "course-enrollments", label: "课程报名", category: "养老健康", requiredFields: ["courseId"], filterFields: ["userId", "courseId", "status"], createExample: { courseId: "hc_1", status: "已报名" } },
  { key: "sos-contacts", label: "SOS 联系人", category: "养老健康", requiredFields: ["name", "phoneNum"], searchFields: ["name", "phoneNum"], filterFields: ["userId", "relation"], createExample: { name: "张家属", phoneNum: "13700000003", relation: "儿子" } },
];

function inferType(value: unknown): string {
  if (Array.isArray(value)) return "array";
  if (value === null) return "null";
  return typeof value;
}

function field(name: string, type: string, description: string): FieldDoc {
  return { name, type, description };
}

const BIZ_SUCCESS_CODE = 200;

const FIELD_DESC_BY_PATH: Record<string, string> = {
  code: `业务状态码（${BIZ_SUCCESS_CODE} 表示成功）`,
  message: "提示信息",
  rows: "业务数据",

  "rows.items": "分页列表数据",
  "rows.items[]": "列表元素（单条记录）",
  "rows.total": "总条数",
  "rows.page": "页码",
  "rows.pageSize": "每页条数",
};

const FIELD_DESC_BY_NAME: Record<string, string> = {
  id: "记录 ID",
  createdAt: "创建时间（ISO）",
  updatedAt: "更新时间（ISO）",

  userId: "用户 ID",
  ownerUserId: "所属用户 ID",
  borrowerUserId: "借用用户 ID",

  username: "用户名/账号",
  phoneNum: "手机号",
  displayName: "显示名",
  role: "角色",
  status: "状态",

  title: "标题",
  summary: "摘要",
  source: "来源",
  publishedAt: "发布日期（YYYY-MM-DD）",
  scene: "场景/模块标识",
  coverUrl: "封面图 URL",

  imageUrl: "图片 URL",
  linkUrl: "跳转链接/路径",

  name: "名称",
  category: "分类",
  suggestion: "处理建议（简要）",
  details: "处理指南（详细）",

  keyword: "搜索关键词",
  resultName: "匹配结果名称",

  date: "日期（YYYY-MM-DD）",
  action: "行为/打卡内容",
  points: "积分",
  note: "备注",

  question: "题目",
  options: "选项列表",
  answer: "答案",
  explanation: "解析",

  answers: "用户作答列表",
  questionId: "题目 ID",
  totalQuestions: "题目总数（自动计算）",
  correctCount: "答对数量（自动计算）",
  score: "得分/正确率（0-100，自动计算）",

  city: "城市",
  aqi: "AQI 指数",
  pm25: "PM2.5 指数",
  qualityLevel: "空气质量等级",
  observedAt: "观测时间（ISO）",

  description: "描述",
  priority: "优先级",
  location: "地点",
  startAt: "开始时间（ISO）",
  endAt: "结束时间（ISO）",
  capacity: "容量/名额上限",

  activityId: "活动 ID",
  content: "内容",
  tags: "标签列表",
  likes: "点赞数",
  postId: "动态/帖子 ID",

  code: "编号/编码",
  pricePerHour: "每小时价格",
  slotId: "车位 ID",

  deposit: "押金",
  itemId: "物品 ID",
  borrowAt: "借用时间（ISO）",
  returnAt: "归还时间（ISO，可选）",

  medicineName: "药品名称",
  dosage: "剂量/用量",
  frequency: "频率",
  remindAt: "提醒时间（HH:mm）",

  reportDate: "报告日期（YYYY-MM-DD）",
  heartRate: "心率（bpm）",
  bloodPressure: "血压（如 120/80）",
  bloodOxygen: "血氧（SpO2）",

  calories: "热量（kcal）",
  available: "是否可用/可订",

  menuId: "菜单 ID",
  quantity: "数量",

  instructor: "讲师/教练",
  durationMinutes: "时长（分钟）",

  courseId: "课程 ID",
  relation: "关系",

  tokenType: "固定为 JWT",
  token: "JWT token",
  authorization: "用于请求头 Authorization 的 token（与 token 相同）",
  user: "用户信息",

  quickStats: "统计数据",
  ecoCheckins: "累计环保打卡次数",
  ecoPoints: "累计环保积分",
  quizAttempts: "知识问答次数",
  avgQuizScore: "平均得分（0-100）",
  quizCorrectRate: "正确率（0-100）",
  openPropertyTickets: "未关闭的物业工单数量",
  mealOrders: "助餐订单数量",
  latestBanners: "最新轮播图列表",
  latestArticles: "最新资讯列表",

  serverTime: "服务端时间（ISO）",
};

function describeField(path: string) {
  if (FIELD_DESC_BY_PATH[path]) return FIELD_DESC_BY_PATH[path];

  if (path.endsWith("[]")) return "数组元素";

  const last = (path.split(".").pop() || path).replace(/\[\]$/, "");
  if (FIELD_DESC_BY_NAME[last]) return FIELD_DESC_BY_NAME[last];
  return `${last} 字段`;
}

function flattenExample(value: unknown, path: string, out: FieldDoc[]) {
  out.push(field(path, inferType(value), describeField(path)));

  if (Array.isArray(value)) {
    if (value.length) {
      flattenExample(value[0], `${path}[]`, out);
    }
    return;
  }

  if (value && typeof value === "object") {
    Object.entries(value as Record<string, unknown>).forEach(([key, child]) => {
      flattenExample(child, `${path}.${key}`, out);
    });
  }
}

function buildResponseFields(successExample: Record<string, unknown>): FieldDoc[] {
  const out: FieldDoc[] = [];
  Object.entries(successExample).forEach(([key, value]) => {
    flattenExample(value, key, out);
  });
  return out;
}

function param(name: string, value: unknown, required: boolean, description?: string): ParamDoc {
  return {
    name,
    type: inferType(value),
    required,
    description: description || `${name} 参数`,
    example: typeof value === "object" ? JSON.stringify(value) : String(value),
  };
}

// Some resources add server-side fields (e.g. userId from token, computed quiz stats).
const RESOURCE_RESPONSE_EXTRAS: Record<string, Record<string, unknown>> = {
  "garbage-search-histories": { userId: "u_demo_1" },
  "eco-checkins": { userId: "u_demo_1" },
  "quiz-attempts": { userId: "u_demo_1", totalQuestions: 3, correctCount: 2, score: 67 },
  "property-tickets": { userId: "u_demo_1" },
  "activity-enrollments": { userId: "u_demo_1" },
  "neighbor-posts": { userId: "u_demo_1" },
  "post-comments": { userId: "u_demo_1" },
  "parking-reservations": { userId: "u_demo_1" },
  "shared-items": { ownerUserId: "u_demo_1" },
  "item-borrowings": { borrowerUserId: "u_demo_1", returnAt: "2026-02-13T12:00:00.000Z" },
  "medication-reminders": { userId: "u_demo_1" },
  "health-reports": { userId: "u_demo_1" },
  "meal-orders": { userId: "u_demo_1" },
  "course-enrollments": { userId: "u_demo_1" },
  "sos-contacts": { userId: "u_demo_1" },
};

function sampleRows(spec: ResourceSpec) {
  const extra = RESOURCE_RESPONSE_EXTRAS[spec.key] || {};
  return {
    id: `${spec.key}_1`,
    ...extra,
    ...spec.createExample,
    createdAt: "2026-02-13T13:00:00.000Z",
    updatedAt: "2026-02-13T13:00:00.000Z",
  };
}

function buildResourceEndpoints(spec: ResourceSpec): EndpointDoc[] {
  const path = `/api/${spec.key}`;
  const rows = sampleRows(spec);
  const bodyParams = Object.keys(spec.createExample).map((k) =>
    param(k, spec.createExample[k], spec.requiredFields.includes(k)),
  );
  const queryParams: ParamDoc[] = [
    { name: "page", type: "number", required: false, description: "页码，默认 1", example: "1" },
    { name: "pageSize", type: "number", required: false, description: "每页条数，默认 10", example: "10" },
    { name: "keyword", type: "string", required: false, description: spec.searchFields?.length ? `关键字搜索（${spec.searchFields.join(", ")}）` : "关键字搜索", example: spec.searchFields?.[0] || "" },
    ...(spec.filterFields || []).map((f) => ({
      name: f,
      type: "string",
      required: false,
      description: `${f} 过滤`,
      example: String(spec.createExample[f] ?? ""),
    })),
  ];

  return [
    {
      id: `${spec.key}-list`,
      category: spec.category,
      title: `${spec.label} - 列表查询`,
      method: "GET",
      path,
      summary: `分页查询 ${spec.label}`,
      authRequired: true,
      headers: READ_HEADERS,
      query: queryParams,
      body: [],
      requestExample: null,
      successExample: { code: BIZ_SUCCESS_CODE, message: `${spec.label}列表查询成功`, rows: { items: [rows], total: 1, page: 1, pageSize: 10 } },
      failureExamples: COMMON_READ_FAILS,
      responseFields: [
        field("items", "array", "当前页数据"),
        field("total", "number", "总条数"),
        field("page", "number", "页码"),
        field("pageSize", "number", "每页条数"),
      ],
    },
    {
      id: `${spec.key}-detail`,
      category: spec.category,
      title: `${spec.label} - 详情查询`,
      method: "GET",
      path: `${path}/{id}`,
      summary: `按 ID 查询 ${spec.label}`,
      authRequired: true,
      headers: READ_HEADERS,
      query: [],
      body: [],
      requestExample: null,
      successExample: { code: BIZ_SUCCESS_CODE, message: `${spec.label}详情查询成功`, rows },
      failureExamples: [{ title: "资源不存在", payload: { code: 1004, message: `${spec.label}不存在`, rows: null } }],
      responseFields: [
        field("id", "string", "主键 ID"),
        field("createdAt", "string", "创建时间"),
        field("updatedAt", "string", "更新时间"),
      ],
    },
    {
      id: `${spec.key}-create`,
      category: spec.category,
      title: `${spec.label} - 新增`,
      method: "POST",
      path,
      summary: `新增 ${spec.label}`,
      authRequired: true,
      headers: WRITE_HEADERS,
      query: [],
      body: bodyParams,
      requestExample: spec.createExample,
      successExample: { code: BIZ_SUCCESS_CODE, message: `${spec.label}创建成功`, rows },
      failureExamples: [
        ...COMMON_WRITE_FAILS,
        { title: "必填项缺失", payload: { code: 1001, message: `${spec.requiredFields[0] || "字段"}为必填项`, rows: null } },
      ],
      responseFields: [
        field("id", "string", "主键 ID"),
        field("createdAt", "string", "创建时间"),
        field("updatedAt", "string", "更新时间"),
      ],
    },
    {
      id: `${spec.key}-update`,
      category: spec.category,
      title: `${spec.label} - 修改`,
      method: "PUT",
      path: `${path}/{id}`,
      summary: `按 ID 修改 ${spec.label}`,
      authRequired: true,
      headers: WRITE_HEADERS,
      query: [],
      body: bodyParams.map((item) => ({ ...item, required: false })),
      requestExample: spec.createExample,
      successExample: { code: BIZ_SUCCESS_CODE, message: `${spec.label}更新成功`, rows },
      failureExamples: [
        ...COMMON_WRITE_FAILS,
        { title: "资源不存在", payload: { code: 1004, message: `${spec.label}不存在`, rows: null } },
      ],
      responseFields: [
        field("id", "string", "主键 ID"),
        field("updatedAt", "string", "更新时间"),
      ],
    },
    {
      id: `${spec.key}-delete`,
      category: spec.category,
      title: `${spec.label} - 删除`,
      method: "DELETE",
      path: `${path}/{id}`,
      summary: `按 ID 删除 ${spec.label}`,
      authRequired: true,
      headers: WRITE_HEADERS,
      query: [],
      body: [],
      requestExample: null,
      successExample: { code: BIZ_SUCCESS_CODE, message: `${spec.label}删除成功`, rows },
      failureExamples: [
        ...COMMON_WRITE_FAILS,
        { title: "资源不存在", payload: { code: 1004, message: `${spec.label}不存在`, rows: null } },
      ],
      responseFields: [field("id", "string", "主键 ID")],
    },
  ];
}

const AUTH_ENDPOINTS: EndpointDoc[] = [
  {
    id: "auth-phone-code-current",
    category: "登录与鉴权",
    title: "获取当前手机验证码",
    method: "GET",
    path: "/api/auth/phone-codes/current",
    summary: "获取当前验证码（5分钟自动切换），用于手机号登录",
    authRequired: false,
    headers: [],
    query: [],
    body: [],
    requestExample: null,
    successExample: {
      code: BIZ_SUCCESS_CODE,
      message: "验证码获取成功",
      rows: { key: "<code>", expiresAt: "2026-02-13T13:05:00.000Z", expiresInSeconds: 300 },
    },
    failureExamples: [],
    responseFields: [
      field("key", "string", "当前验证码（所有手机号通用）"),
      field("expiresAt", "string", "验证码失效时间（ISO）"),
      field("expiresInSeconds", "number", "距离验证码失效剩余秒数"),
    ],
  },
  {
    id: "auth-phone",
    category: "登录与鉴权",
    title: "手机号验证码登录",
    method: "POST",
    path: "/api/auth/phone-sessions",
    summary: "手机号登录，验证码每 5 分钟动态切换（先调用 /api/auth/phone-codes/current 获取）",
    authRequired: false,
    headers: [HEADER_JSON],
    query: [],
    body: [
      { name: "phoneNum", type: "string", required: true, description: "11 位手机号", example: "13800138000" },
      { name: "key", type: "string", required: true, description: "从 /api/auth/phone-codes/current 获取", example: "<code>" },
    ],
    requestExample: { phoneNum: "13800138000", key: "<code>" },
    successExample: {
      code: BIZ_SUCCESS_CODE,
      message: "手机号登录成功",
      rows: {
        tokenType: "JWT",
        token: "<jwt>",
        authorization: "<jwt>",
        user: { id: "u_phone_13800138000", username: "phone_8000", phoneNum: "13800138000", displayName: "手机号用户8000", role: "学员", status: "启用" },
      },
    },
    failureExamples: [
      { title: "手机号不合法", payload: { code: 2001, message: "手机号必须为 11 位数字", rows: null } },
      { title: "验证码错误", payload: { code: 2002, message: "验证码错误或已过期", rows: null } },
      { title: "缺少 Content-Type", payload: { code: 1006, message: "请求头 Content-Type 必须为 application/json", rows: null } },
    ],
    responseFields: [
      field("tokenType", "string", "固定 JWT"),
      field("token", "string", "JWT 字符串"),
      field("authorization", "string", "可直接用于 Authorization 请求头"),
      field("user", "object", "登录用户信息"),
    ],
  },
  {
    id: "auth-password",
    category: "登录与鉴权",
    title: "账号密码登录",
    method: "POST",
    path: "/api/auth/password-sessions",
    summary: "固定账号 test01 / 123456",
    authRequired: false,
    headers: [HEADER_JSON],
    query: [],
    body: [
      { name: "username", type: "string", required: true, description: "固定 test01", example: "test01" },
      { name: "password", type: "string", required: true, description: "固定 123456", example: "123456" },
    ],
    requestExample: { username: "test01", password: "123456" },
    successExample: {
      code: BIZ_SUCCESS_CODE,
      message: "账号登录成功",
      rows: {
        tokenType: "JWT",
        token: "<jwt>",
        authorization: "<jwt>",
        user: { id: "u_admin", username: "test01", phoneNum: "13800000001", displayName: "教学管理员", role: "管理员", status: "启用" },
      },
    },
    failureExamples: [
      { title: "账号或密码错误", payload: { code: 2003, message: "账号或密码错误", rows: null } },
      { title: "缺少 Content-Type", payload: { code: 1006, message: "请求头 Content-Type 必须为 application/json", rows: null } },
    ],
    responseFields: [
      field("tokenType", "string", "固定 JWT"),
      field("token", "string", "JWT 字符串"),
      field("authorization", "string", "可直接用于 Authorization 请求头"),
      field("user", "object", "登录用户信息"),
    ],
  },
];

const SYSTEM_ENDPOINTS: EndpointDoc[] = [
  {
    id: "health",
    category: "系统接口",
    title: "健康检查",
    method: "GET",
    path: "/api/health",
    summary: "检查服务是否在线",
    authRequired: false,
    headers: [],
    query: [],
    body: [],
    requestExample: null,
    successExample: { code: BIZ_SUCCESS_CODE, message: "服务运行正常", rows: { serverTime: "2026-02-13T13:00:00.000Z" } },
    failureExamples: [],
    responseFields: [field("serverTime", "string", "服务端时间")],
  },
  {
    id: "dashboard",
    category: "仪表盘",
    title: "仪表盘概览",
    method: "GET",
    path: "/api/dashboards/overview",
    summary: "获取聚合统计数据",
    authRequired: true,
    headers: READ_HEADERS,
    query: [
      { name: "userId", type: "string", required: false, description: "不传则取当前用户", example: "u_demo_1" },
      { name: "city", type: "string", required: false, description: "AQI 指数对应城市（不传则取最新一条）", example: "广州" },
    ],
    body: [],
    requestExample: null,
    successExample: {
      code: BIZ_SUCCESS_CODE,
      message: "仪表盘概览查询成功",
      rows: {
        userId: "u_demo_1",
        quickStats: {
          aqi: 62,
          ecoCheckins: 1,
          ecoPoints: 10,
          quizAttempts: 1,
          avgQuizScore: 80,
          quizCorrectRate: 80,
          openPropertyTickets: 1,
          mealOrders: 1,
        },
        latestBanners: [
          {
            id: "bn_1",
            title: "2026 低碳出行挑战赛",
            imageUrl: "https://picsum.photos/id/1015/1600/900.jpg",
            linkUrl: "/pages/eco/challenge",
            scene: "环保",
            createdAt: "2026-01-20T09:00:00.000Z",
            updatedAt: "2026-02-13T09:10:00.000Z",
          },
        ],
        latestArticles: [
          {
            id: "ar_1",
            title: "厨余垃圾分类五步法",
            summary: "用于教学演示的摘要",
            source: "平台编辑",
            publishedAt: "2026-02-10",
            scene: "环保",
            coverUrl: "https://picsum.photos/id/1043/1200/800.jpg",
            createdAt: "2026-02-10T09:00:00.000Z",
            updatedAt: "2026-02-10T09:00:00.000Z",
          },
        ],
      },
    },
    failureExamples: COMMON_READ_FAILS,
    responseFields: [
      field("userId", "string", "用户 ID"),
      field("quickStats", "object", "统计信息"),
      field("latestBanners", "array", "最新轮播图"),
      field("latestArticles", "array", "最新资讯"),
    ],
  },
];

export const API_DOCS: EndpointDoc[] = [
  ...AUTH_ENDPOINTS,
  ...SYSTEM_ENDPOINTS,
  ...RESOURCE_SPECS.flatMap(buildResourceEndpoints),
].map((endpoint) => ({
  ...endpoint,
  responseFields: buildResponseFields(endpoint.successExample),
}));
