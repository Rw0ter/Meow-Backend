const fs = require("fs");
const path = require("path");

// Make the large auto-generated parts of seed.js look realistic (no placeholder text),
// and ensure all Chinese stays as UTF-8. We keep the original hand-written blocks
// (ar_1..ar_4, gi_1..gi_5) unchanged, and rewrite only:
// - articles: ar_5..ar_186
// - garbageItems: gi_6..gi_29
const seedPath = path.join(__dirname, "..", "src", "data", "seed.js");

function pad2(n) {
  return String(n).padStart(2, "0");
}

function tsLiteral(date) {
  // Keep timestamps correct: feed ISO-8601 UTC, so ts() roundtrips without time shift.
  return date.toISOString();
}

function xorshift32(seed) {
  // Deterministic PRNG for stable seed generation.
  let x = seed >>> 0;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 0xffffffff;
  };
}

const LOCATION = ["桂城", "祖庙", "里水", "大沥", "张槎", "南庄", "狮山", "西樵"];
const COMMUNITY = ["金桂花园", "海景新城", "怡景苑", "锦绣华庭", "翠湖雅居", "阳光里", "和顺家园", "星河湾"];

const ARTICLE_TOPICS = {
  环保: [
    "垃圾分类督导", "餐厨垃圾减量", "小区投放点整治", "低碳出行倡议", "河涌巡查", "节能减排宣传",
    "可回收物回收日", "有害垃圾集中回收", "厨余处理台账", "噪声与扬尘治理",
  ],
  社区: [
    "物业工单响应", "电梯维保提醒", "消防通道排查", "夜间巡逻通报", "文明养犬宣传", "便民服务日",
    "社区义诊预告", "充电桩管理", "楼道杂物清理", "停车秩序整治",
  ],
  共享: [
    "共享车位试运行", "共享物品借还规则", "停车预约高峰提示", "共享仓储管理", "押金退还说明", "设备巡检通告",
    "错峰停车优惠", "共享雨伞投放", "共享工具箱上新", "异常占位处理",
  ],
  养老: [
    "慢病随访提醒", "用药依从性建议", "睡眠管理小贴士", "防跌倒训练课", "膳食营养建议", "血压自测指南",
    "冬春季呼吸道防护", "居家康复动作", "健康课程报名", "心理关怀热线",
  ],
};

const ARTICLE_SOURCES = {
  环保: ["市生态环境局", "城管发布", "社区环保志愿队", "环卫服务中心"],
  社区: ["社区居委会", "街道办", "物业服务中心", "社区服务站"],
  共享: ["社区共享平台", "停车运营方", "物业服务中心", "共享运营小组"],
  养老: ["社区卫生服务中心", "健康管理中心", "长者服务站", "家医团队"],
};

const COVER_KEYWORDS = {
  环保: "recycle,green,environment",
  社区: "community,city,neighborhood",
  共享: "parking,sharing,city",
  养老: "elderly,health,care",
};

function buildArticleBlock(idNum, date) {
  const scenes = ["环保", "社区", "共享", "养老"];
  const scene = scenes[idNum % scenes.length];

  const rnd = xorshift32(idNum * 2654435761);
  const loc = LOCATION[Math.floor(rnd() * LOCATION.length)];
  const comm = COMMUNITY[Math.floor(rnd() * COMMUNITY.length)];
  const topics = ARTICLE_TOPICS[scene];
  const topic = topics[Math.floor(rnd() * topics.length)];
  const sources = ARTICLE_SOURCES[scene];
  const source = sources[Math.floor(rnd() * sources.length)];

  const publishedAt = `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
  const coverUrl = `https://images.unsplash.com/featured/?${COVER_KEYWORDS[scene]}`;
  const tsVal = tsLiteral(date);

  const n1 = 6 + Math.floor(rnd() * 18);
  const n2 = 2 + Math.floor(rnd() * 12);
  const n3 = Math.max(0, n2 - (1 + Math.floor(rnd() * 3)));

  let title = "";
  let summary = "";
  if (scene === "环保") {
    title = `${loc}街道${topic}简报（第${idNum}期）`;
    summary = `本周在${comm}等${n1}个点位开展联合检查，发现分类不规范${n2}处，已整改${n3}处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。`;
  } else if (scene === "社区") {
    title = `${comm}${topic}周报`;
    summary = `本周累计受理工单${n1}单，平均响应时长约${8 + Math.floor(rnd() * 24)}分钟；现场复核${n2}项问题，已闭环${n3}项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。`;
  } else if (scene === "共享") {
    title = `${comm}${topic}提示`;
    summary = `近期${comm}共享服务使用量上升，晚高峰预约需求增加约${10 + Math.floor(rnd() * 40)}%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。`;
  } else {
    title = `${loc}长者服务：${topic}`;
    summary = `结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。`;
  }

  return [
    "    {",
    `      id: "ar_${idNum}",`,
    `      title: "${title}",`,
    `      summary: "${summary}",`,
    `      source: "${source}",`,
    `      publishedAt: "${publishedAt}",`,
    `      scene: "${scene}",`,
    `      coverUrl: "${coverUrl}",`,
    `      createdAt: ts("${tsVal}"),`,
    `      updatedAt: ts("${tsVal}")`,
    "    }",
  ].join("\n");
}

const GARBAGE_POOL = [
  { name: "剩饭剩菜", category: "厨余垃圾", suggestion: "沥干水分后投放", details: "建议使用厨余袋收集，避免汤汁外漏造成异味。" },
  { name: "菜叶菜根", category: "厨余垃圾", suggestion: "控干后投放", details: "含水量高，投放前尽量沥水，减少桶内渗滤液。" },
  { name: "水果皮（橙皮/西瓜皮）", category: "厨余垃圾", suggestion: "直接投放厨余桶", details: "属于易腐有机物，可与其他厨余一起处理。" },
  { name: "茶叶渣", category: "厨余垃圾", suggestion: "沥干后投放", details: "可与果皮、菜叶一起投放，避免混入塑料包装。" },
  { name: "纸箱", category: "可回收物", suggestion: "压平捆扎后投放", details: "尽量保持干燥，减少油污污染回收价值。" },
  { name: "快递包装纸袋", category: "可回收物", suggestion: "清空后投放", details: "撕掉胶带不强制，但建议减少混杂杂质。" },
  { name: "饮料塑料瓶（PET）", category: "可回收物", suggestion: "清空压扁后投放", details: "瓶盖可一并投放，注意不要夹带液体。" },
  { name: "玻璃瓶", category: "可回收物", suggestion: "轻放投放回收桶", details: "如已破碎，建议包裹后再投放并标注防割伤。" },
  { name: "旧衣物", category: "可回收物", suggestion: "打包后投放旧衣回收箱", details: "保持干燥清洁，避免混入湿垃圾和尖锐物。" },
  { name: "废旧电池", category: "有害垃圾", suggestion: "投放到有害垃圾回收点", details: "含重金属，禁止随生活垃圾混投。" },
  { name: "过期药品", category: "有害垃圾", suggestion: "交到药品回收箱/点", details: "包装与药片一并回收，避免污染水体与土壤。" },
  { name: "水银体温计", category: "有害垃圾", suggestion: "密封后投放有害回收点", details: "破损时用纸巾包裹并密封，避免汞挥发。" },
  { name: "一次性口罩", category: "其他垃圾", suggestion: "密封后投放其他垃圾桶", details: "使用后可能有污染，建议折叠后装袋再投放。" },
  { name: "卫生纸", category: "其他垃圾", suggestion: "直接投放其他垃圾桶", details: "纤维短且易污染，不适合回收。" },
  { name: "陶瓷碎片", category: "其他垃圾", suggestion: "包裹防割后投放", details: "避免划伤清运人员，可用硬纸包裹并贴提示。" },
  { name: "一次性餐盒（有油污）", category: "其他垃圾", suggestion: "沥干残渣后投放", details: "油污重的塑料/纸质餐盒回收价值低，按其他垃圾处理。" },
];

function buildGarbageItemBlock(idNum, date) {
  const rnd = xorshift32(idNum * 1103515245);
  const item = GARBAGE_POOL[(idNum + Math.floor(rnd() * 7)) % GARBAGE_POOL.length];
  const tsVal = tsLiteral(date);
  return [
    "    {",
    `      id: "gi_${idNum}",`,
    `      name: "${item.name}",`,
    `      category: "${item.category}",`,
    `      suggestion: "${item.suggestion}",`,
    `      details: "${item.details}",`,
    `      createdAt: ts("${tsVal}"),`,
    `      updatedAt: ts("${tsVal}")`,
    "    }",
  ].join("\n");
}

function rewriteTailArray(raw, arrayKey, keepLastId) {
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  if (eol !== "\n") {
    // Normalize to LF. This repo is already LF; keeping it consistent avoids mixed EOL.
    raw = raw.replace(/\r\n/g, "\n");
  }

  const startToken = `${arrayKey}: [`;
  const startIdx = raw.indexOf(startToken);
  if (startIdx < 0) throw new Error(`Cannot find array ${arrayKey}`);

  const closeIdx = raw.indexOf("\n  ],", startIdx);
  if (closeIdx < 0) throw new Error(`Cannot find closing for array ${arrayKey}`);

  const slice = raw.slice(startIdx, closeIdx);
  const keepIdToken = `id: "${keepLastId}",`;
  const keepIdx = slice.indexOf(keepIdToken);
  if (keepIdx < 0) throw new Error(`Cannot find keep id ${keepLastId} within ${arrayKey}`);

  const tailStartInSlice = slice.indexOf("\n    },", keepIdx);
  if (tailStartInSlice < 0) throw new Error(`Cannot find end of object for ${keepLastId} within ${arrayKey}`);
  const replaceStart = startIdx + tailStartInSlice + "\n    },".length; // right after the comma

  // Generate replacement blocks based on which array we're fixing.
  let blocks = [];
  if (arrayKey === "articles") {
    const from = 5;
    const to = 186;
    const base = new Date("2026-02-01T00:00:00+08:00");
    for (let n = from; n <= to; n++) {
      const d = new Date(base.getTime() + (n - from + 1) * 3600 * 1000);
      blocks.push(buildArticleBlock(n, d));
    }
  } else if (arrayKey === "garbageItems") {
    const from = 6;
    const to = 29;
    const base = new Date("2026-01-31T00:00:00+08:00");
    for (let n = from; n <= to; n++) {
      const d = new Date(base.getTime() + (n - from + 1) * 1800 * 1000);
      blocks.push(buildGarbageItemBlock(n, d));
    }
  } else {
    throw new Error(`Unsupported arrayKey: ${arrayKey}`);
  }

  const replacement = "\n" + blocks.join(",\n") + "\n";
  return raw.slice(0, replaceStart) + replacement + raw.slice(closeIdx);
}

const before = fs.readFileSync(seedPath, "utf8");
let after = before;
after = rewriteTailArray(after, "articles", "ar_4");
after = rewriteTailArray(after, "garbageItems", "gi_5");

fs.writeFileSync(seedPath, after, "utf8");

console.log("seed.js updated: regenerated realistic Chinese for articles ar_5..ar_186 and garbageItems gi_6..gi_29");
