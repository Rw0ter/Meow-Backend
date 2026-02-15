const ts = (value) => new Date(value).toISOString();

module.exports = {
  users: [
    {
      id: "u_admin",
      username: "test01",
      password: "123456",
      phoneNum: "13800000001",
      displayName: "教学管理员",
      role: "管理员",
      status: "启用",
      createdAt: ts("2026-01-01T09:00:00+08:00"),
      updatedAt: ts("2026-02-13T08:30:00+08:00")
    },
    {
      id: "u_demo_1",
      username: "liuwei",
      password: "123456",
      phoneNum: "13900000002",
      displayName: "刘伟",
      role: "学员",
      status: "启用",
      createdAt: ts("2026-01-08T10:15:00+08:00"),
      updatedAt: ts("2026-02-13T08:20:00+08:00")
    },
    {
      id: "u_demo_2",
      username: "chenmin",
      password: "123456",
      phoneNum: "13700000004",
      displayName: "陈敏",
      role: "学员",
      status: "启用",
      createdAt: ts("2026-01-12T14:30:00+08:00"),
      updatedAt: ts("2026-02-12T18:00:00+08:00")
    }
  ],

  banners: [
    {
      id: "bn_1",
      title: "2026 低碳出行挑战赛",
      imageUrl: "https://picsum.photos/id/1015/1600/900.jpg",
      linkUrl: "/pages/eco/challenge",
      scene: "环保",
      createdAt: ts("2026-01-20T09:00:00+08:00"),
      updatedAt: ts("2026-02-13T09:10:00+08:00")
    },
    {
      id: "bn_2",
      title: "周末社区义诊报名中",
      imageUrl: "https://picsum.photos/id/1027/1600/900.jpg",
      linkUrl: "/pages/community/clinic",
      scene: "社区",
      createdAt: ts("2026-01-23T12:00:00+08:00"),
      updatedAt: ts("2026-02-12T16:40:00+08:00")
    },
    {
      id: "bn_3",
      title: "长者防跌倒课程开班",
      imageUrl: "https://picsum.photos/id/1005/1600/900.jpg",
      linkUrl: "/pages/eldercare/fall-prevention",
      scene: "养老",
      createdAt: ts("2026-01-26T15:20:00+08:00"),
      updatedAt: ts("2026-02-11T11:25:00+08:00")
    },
    {
      id: "bn_4",
      title: "社区共享车位夜间优惠",
      imageUrl: "https://picsum.photos/id/1074/1600/900.jpg",
      linkUrl: "/pages/sharing/parking",
      scene: "共享",
      createdAt: ts("2026-01-30T08:10:00+08:00"),
      updatedAt: ts("2026-02-10T20:00:00+08:00")
    }
  ],

  articles: [
    {
      id: "ar_1",
      title: "厨余垃圾分类五步法",
      summary: "从识别、沥水到投放，覆盖家庭场景常见误区。",
      source: "佛山城管发布",
      publishedAt: "2026-02-10",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1043/1200/800.jpg",
      createdAt: ts("2026-02-10T09:00:00+08:00"),
      updatedAt: ts("2026-02-10T09:00:00+08:00")
    },
    {
      id: "ar_2",
      title: "社区夜间巡检整改周报",
      summary: "本周完成照明、消防、楼道杂物三类问题整改 21 项。",
      source: "桂城街道物业办",
      publishedAt: "2026-02-09",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1031/1200/800.jpg",
      createdAt: ts("2026-02-09T18:30:00+08:00"),
      updatedAt: ts("2026-02-09T18:30:00+08:00")
    },
    {
      id: "ar_3",
      title: "长者睡眠管理建议",
      summary: "基于社区卫生服务中心回访数据整理的睡眠习惯建议。",
      source: "南海区健康中心",
      publishedAt: "2026-02-08",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1025/1200/800.jpg",
      createdAt: ts("2026-02-08T11:20:00+08:00"),
      updatedAt: ts("2026-02-08T11:20:00+08:00")
    },
    {
      id: "ar_4",
      title: "社区共享物品借还公约",
      summary: "明确借还时限、押金规则和损坏责任认定流程。",
      source: "社区共治委员会",
      publishedAt: "2026-02-06",
      scene: "共享",
      createdAt: ts("2026-02-06T14:10:00+08:00"),
      updatedAt: ts("2026-02-06T14:10:00+08:00")
    },
    {
      id: "ar_5",
      title: "怡景苑便民服务日周报",
      summary: "本周累计受理工单13单，平均响应时长约31分钟；现场复核5项问题，已闭环4项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-01-31",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-01-31T17:00:00.000Z"),
      updatedAt: ts("2026-01-31T17:00:00.000Z")
    },
    {
      id: "ar_6",
      title: "翠湖雅居共享雨伞投放提示",
      summary: "近期翠湖雅居共享服务使用量上升，晚高峰预约需求增加约29%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-01-31",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-01-31T18:00:00.000Z"),
      updatedAt: ts("2026-01-31T18:00:00.000Z")
    },
    {
      id: "ar_7",
      title: "西樵长者服务：血压自测指南",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "长者服务站",
      publishedAt: "2026-01-31",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-01-31T19:00:00.000Z"),
      updatedAt: ts("2026-01-31T19:00:00.000Z")
    },
    {
      id: "ar_8",
      title: "张槎街道有害垃圾集中回收简报（第8期）",
      summary: "本周在海景新城等23个点位开展联合检查，发现分类不规范12处，已整改11处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-01-31",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-01-31T20:00:00.000Z"),
      updatedAt: ts("2026-01-31T20:00:00.000Z")
    },
    {
      id: "ar_9",
      title: "锦绣华庭文明养犬宣传周报",
      summary: "本周累计受理工单23单，平均响应时长约25分钟；现场复核10项问题，已闭环9项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-01-31",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-01-31T21:00:00.000Z"),
      updatedAt: ts("2026-01-31T21:00:00.000Z")
    },
    {
      id: "ar_10",
      title: "阳光里共享工具箱上新提示",
      summary: "近期阳光里共享服务使用量上升，晚高峰预约需求增加约39%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-01-31",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-01-31T22:00:00.000Z"),
      updatedAt: ts("2026-01-31T22:00:00.000Z")
    },
    {
      id: "ar_11",
      title: "西樵长者服务：冬春季呼吸道防护",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "健康管理中心",
      publishedAt: "2026-01-31",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-01-31T23:00:00.000Z"),
      updatedAt: ts("2026-01-31T23:00:00.000Z")
    },
    {
      id: "ar_12",
      title: "狮山街道可回收物回收日简报（第12期）",
      summary: "本周在海景新城等22个点位开展联合检查，发现分类不规范5处，已整改2处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-01",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-01T00:00:00.000Z"),
      updatedAt: ts("2026-02-01T00:00:00.000Z")
    },
    {
      id: "ar_13",
      title: "星河湾楼道杂物清理周报",
      summary: "本周累计受理工单17单，平均响应时长约16分钟；现场复核13项问题，已闭环10项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-01",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-01T01:00:00.000Z"),
      updatedAt: ts("2026-02-01T01:00:00.000Z")
    },
    {
      id: "ar_14",
      title: "和顺家园共享仓储管理提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约26%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-01",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-01T02:00:00.000Z"),
      updatedAt: ts("2026-02-01T02:00:00.000Z")
    },
    {
      id: "ar_15",
      title: "大沥长者服务：膳食营养建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-01",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-01T03:00:00.000Z"),
      updatedAt: ts("2026-02-01T03:00:00.000Z")
    },
    {
      id: "ar_16",
      title: "桂城街道有害垃圾集中回收简报（第16期）",
      summary: "本周在锦绣华庭等13个点位开展联合检查，发现分类不规范9处，已整改8处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-01",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-01T04:00:00.000Z"),
      updatedAt: ts("2026-02-01T04:00:00.000Z")
    },
    {
      id: "ar_17",
      title: "星河湾消防通道排查周报",
      summary: "本周累计受理工单10单，平均响应时长约19分钟；现场复核10项问题，已闭环9项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "物业服务中心",
      publishedAt: "2026-02-01",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-01T05:00:00.000Z"),
      updatedAt: ts("2026-02-01T05:00:00.000Z")
    },
    {
      id: "ar_18",
      title: "和顺家园设备巡检通告提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约10%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-01",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-01T06:00:00.000Z"),
      updatedAt: ts("2026-02-01T06:00:00.000Z")
    },
    {
      id: "ar_19",
      title: "张槎长者服务：膳食营养建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "健康管理中心",
      publishedAt: "2026-02-01",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-01T07:00:00.000Z"),
      updatedAt: ts("2026-02-01T07:00:00.000Z")
    },
    {
      id: "ar_20",
      title: "大沥街道低碳出行倡议简报（第20期）",
      summary: "本周在怡景苑等9个点位开展联合检查，发现分类不规范8处，已整改7处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "城管发布",
      publishedAt: "2026-02-01",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-01T08:00:00.000Z"),
      updatedAt: ts("2026-02-01T08:00:00.000Z")
    },
    {
      id: "ar_21",
      title: "阳光里楼道杂物清理周报",
      summary: "本周累计受理工单22单，平均响应时长约18分钟；现场复核7项问题，已闭环5项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-01",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-01T09:00:00.000Z"),
      updatedAt: ts("2026-02-01T09:00:00.000Z")
    },
    {
      id: "ar_22",
      title: "和顺家园异常占位处理提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约42%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-01",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-01T10:00:00.000Z"),
      updatedAt: ts("2026-02-01T10:00:00.000Z")
    },
    {
      id: "ar_23",
      title: "祖庙长者服务：用药依从性建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-01",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-01T11:00:00.000Z"),
      updatedAt: ts("2026-02-01T11:00:00.000Z")
    },
    {
      id: "ar_24",
      title: "南庄街道餐厨垃圾减量简报（第24期）",
      summary: "本周在锦绣华庭等9个点位开展联合检查，发现分类不规范9处，已整改7处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-01",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-01T12:00:00.000Z"),
      updatedAt: ts("2026-02-01T12:00:00.000Z")
    },
    {
      id: "ar_25",
      title: "海景新城夜间巡逻通报周报",
      summary: "本周累计受理工单15单，平均响应时长约12分钟；现场复核3项问题，已闭环1项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-01",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-01T13:00:00.000Z"),
      updatedAt: ts("2026-02-01T13:00:00.000Z")
    },
    {
      id: "ar_26",
      title: "和顺家园共享雨伞投放提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约38%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "物业服务中心",
      publishedAt: "2026-02-01",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-01T14:00:00.000Z"),
      updatedAt: ts("2026-02-01T14:00:00.000Z")
    },
    {
      id: "ar_27",
      title: "祖庙长者服务：健康课程报名",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-01",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-01T15:00:00.000Z"),
      updatedAt: ts("2026-02-01T15:00:00.000Z")
    },
    {
      id: "ar_28",
      title: "张槎街道河涌巡查简报（第28期）",
      summary: "本周在翠湖雅居等7个点位开展联合检查，发现分类不规范5处，已整改2处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-01",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-01T16:00:00.000Z"),
      updatedAt: ts("2026-02-01T16:00:00.000Z")
    },
    {
      id: "ar_29",
      title: "阳光里电梯维保提醒周报",
      summary: "本周累计受理工单14单，平均响应时长约12分钟；现场复核3项问题，已闭环0项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "街道办",
      publishedAt: "2026-02-01",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-01T17:00:00.000Z"),
      updatedAt: ts("2026-02-01T17:00:00.000Z")
    },
    {
      id: "ar_30",
      title: "和顺家园押金退还说明提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约42%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-01",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-01T18:00:00.000Z"),
      updatedAt: ts("2026-02-01T18:00:00.000Z")
    },
    {
      id: "ar_31",
      title: "祖庙长者服务：膳食营养建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "长者服务站",
      publishedAt: "2026-02-01",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-01T19:00:00.000Z"),
      updatedAt: ts("2026-02-01T19:00:00.000Z")
    },
    {
      id: "ar_32",
      title: "祖庙街道垃圾分类督导简报（第32期）",
      summary: "本周在星河湾等22个点位开展联合检查，发现分类不规范8处，已整改7处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-01",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-01T20:00:00.000Z"),
      updatedAt: ts("2026-02-01T20:00:00.000Z")
    },
    {
      id: "ar_33",
      title: "翠湖雅居电梯维保提醒周报",
      summary: "本周累计受理工单22单，平均响应时长约10分钟；现场复核12项问题，已闭环10项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-01",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-01T21:00:00.000Z"),
      updatedAt: ts("2026-02-01T21:00:00.000Z")
    },
    {
      id: "ar_34",
      title: "星河湾共享工具箱上新提示",
      summary: "近期星河湾共享服务使用量上升，晚高峰预约需求增加约23%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-01",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-01T22:00:00.000Z"),
      updatedAt: ts("2026-02-01T22:00:00.000Z")
    },
    {
      id: "ar_35",
      title: "南庄长者服务：居家康复动作",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-01",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-01T23:00:00.000Z"),
      updatedAt: ts("2026-02-01T23:00:00.000Z")
    },
    {
      id: "ar_36",
      title: "桂城街道低碳出行倡议简报（第36期）",
      summary: "本周在翠湖雅居等15个点位开展联合检查，发现分类不规范13处，已整改11处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-02",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-02T00:00:00.000Z"),
      updatedAt: ts("2026-02-02T00:00:00.000Z")
    },
    {
      id: "ar_37",
      title: "阳光里便民服务日周报",
      summary: "本周累计受理工单23单，平均响应时长约17分钟；现场复核6项问题，已闭环5项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "物业服务中心",
      publishedAt: "2026-02-02",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-02T01:00:00.000Z"),
      updatedAt: ts("2026-02-02T01:00:00.000Z")
    },
    {
      id: "ar_38",
      title: "金桂花园共享雨伞投放提示",
      summary: "近期金桂花园共享服务使用量上升，晚高峰预约需求增加约10%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-02",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-02T02:00:00.000Z"),
      updatedAt: ts("2026-02-02T02:00:00.000Z")
    },
    {
      id: "ar_39",
      title: "桂城长者服务：防跌倒训练课",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-02",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-02T03:00:00.000Z"),
      updatedAt: ts("2026-02-02T03:00:00.000Z")
    },
    {
      id: "ar_40",
      title: "狮山街道河涌巡查简报（第40期）",
      summary: "本周在翠湖雅居等8个点位开展联合检查，发现分类不规范2处，已整改0处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-02",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-02T04:00:00.000Z"),
      updatedAt: ts("2026-02-02T04:00:00.000Z")
    },
    {
      id: "ar_41",
      title: "星河湾社区义诊预告周报",
      summary: "本周累计受理工单12单，平均响应时长约21分钟；现场复核6项问题，已闭环3项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-02",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-02T05:00:00.000Z"),
      updatedAt: ts("2026-02-02T05:00:00.000Z")
    },
    {
      id: "ar_42",
      title: "怡景苑错峰停车优惠提示",
      summary: "近期怡景苑共享服务使用量上升，晚高峰预约需求增加约11%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-02",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-02T06:00:00.000Z"),
      updatedAt: ts("2026-02-02T06:00:00.000Z")
    },
    {
      id: "ar_43",
      title: "桂城长者服务：防跌倒训练课",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-02",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-02T07:00:00.000Z"),
      updatedAt: ts("2026-02-02T07:00:00.000Z")
    },
    {
      id: "ar_44",
      title: "南庄街道厨余处理台账简报（第44期）",
      summary: "本周在翠湖雅居等17个点位开展联合检查，发现分类不规范11处，已整改8处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "城管发布",
      publishedAt: "2026-02-02",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-02T08:00:00.000Z"),
      updatedAt: ts("2026-02-02T08:00:00.000Z")
    },
    {
      id: "ar_45",
      title: "锦绣华庭楼道杂物清理周报",
      summary: "本周累计受理工单12单，平均响应时长约26分钟；现场复核6项问题，已闭环5项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-02",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-02T09:00:00.000Z"),
      updatedAt: ts("2026-02-02T09:00:00.000Z")
    },
    {
      id: "ar_46",
      title: "金桂花园共享工具箱上新提示",
      summary: "近期金桂花园共享服务使用量上升，晚高峰预约需求增加约29%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-02",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-02T10:00:00.000Z"),
      updatedAt: ts("2026-02-02T10:00:00.000Z")
    },
    {
      id: "ar_47",
      title: "祖庙长者服务：用药依从性建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "长者服务站",
      publishedAt: "2026-02-02",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-02T11:00:00.000Z"),
      updatedAt: ts("2026-02-02T11:00:00.000Z")
    },
    {
      id: "ar_48",
      title: "大沥街道垃圾分类督导简报（第48期）",
      summary: "本周在星河湾等19个点位开展联合检查，发现分类不规范11处，已整改9处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-02",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-02T12:00:00.000Z"),
      updatedAt: ts("2026-02-02T12:00:00.000Z")
    },
    {
      id: "ar_49",
      title: "和顺家园便民服务日周报",
      summary: "本周累计受理工单21单，平均响应时长约12分钟；现场复核5项问题，已闭环4项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-02",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-02T13:00:00.000Z"),
      updatedAt: ts("2026-02-02T13:00:00.000Z")
    },
    {
      id: "ar_50",
      title: "锦绣华庭共享仓储管理提示",
      summary: "近期锦绣华庭共享服务使用量上升，晚高峰预约需求增加约24%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-02",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-02T14:00:00.000Z"),
      updatedAt: ts("2026-02-02T14:00:00.000Z")
    },
    {
      id: "ar_51",
      title: "大沥长者服务：慢病随访提醒",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-02",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-02T15:00:00.000Z"),
      updatedAt: ts("2026-02-02T15:00:00.000Z")
    },
    {
      id: "ar_52",
      title: "桂城街道垃圾分类督导简报（第52期）",
      summary: "本周在翠湖雅居等20个点位开展联合检查，发现分类不规范13处，已整改10处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-02",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-02T16:00:00.000Z"),
      updatedAt: ts("2026-02-02T16:00:00.000Z")
    },
    {
      id: "ar_53",
      title: "锦绣华庭夜间巡逻通报周报",
      summary: "本周累计受理工单12单，平均响应时长约17分钟；现场复核10项问题，已闭环8项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "街道办",
      publishedAt: "2026-02-02",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-02T17:00:00.000Z"),
      updatedAt: ts("2026-02-02T17:00:00.000Z")
    },
    {
      id: "ar_54",
      title: "锦绣华庭异常占位处理提示",
      summary: "近期锦绣华庭共享服务使用量上升，晚高峰预约需求增加约43%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "物业服务中心",
      publishedAt: "2026-02-02",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-02T18:00:00.000Z"),
      updatedAt: ts("2026-02-02T18:00:00.000Z")
    },
    {
      id: "ar_55",
      title: "南庄长者服务：睡眠管理小贴士",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-02",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-02T19:00:00.000Z"),
      updatedAt: ts("2026-02-02T19:00:00.000Z")
    },
    {
      id: "ar_56",
      title: "祖庙街道厨余处理台账简报（第56期）",
      summary: "本周在金桂花园等10个点位开展联合检查，发现分类不规范4处，已整改3处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-02",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-02T20:00:00.000Z"),
      updatedAt: ts("2026-02-02T20:00:00.000Z")
    },
    {
      id: "ar_57",
      title: "阳光里便民服务日周报",
      summary: "本周累计受理工单12单，平均响应时长约11分钟；现场复核3项问题，已闭环0项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-02",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-02T21:00:00.000Z"),
      updatedAt: ts("2026-02-02T21:00:00.000Z")
    },
    {
      id: "ar_58",
      title: "怡景苑设备巡检通告提示",
      summary: "近期怡景苑共享服务使用量上升，晚高峰预约需求增加约12%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-02",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-02T22:00:00.000Z"),
      updatedAt: ts("2026-02-02T22:00:00.000Z")
    },
    {
      id: "ar_59",
      title: "南庄长者服务：心理关怀热线",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "长者服务站",
      publishedAt: "2026-02-02",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-02T23:00:00.000Z"),
      updatedAt: ts("2026-02-02T23:00:00.000Z")
    },
    {
      id: "ar_60",
      title: "南庄街道餐厨垃圾减量简报（第60期）",
      summary: "本周在翠湖雅居等18个点位开展联合检查，发现分类不规范13处，已整改12处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-03",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-03T00:00:00.000Z"),
      updatedAt: ts("2026-02-03T00:00:00.000Z")
    },
    {
      id: "ar_61",
      title: "星河湾社区义诊预告周报",
      summary: "本周累计受理工单6单，平均响应时长约12分钟；现场复核8项问题，已闭环5项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-03",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-03T01:00:00.000Z"),
      updatedAt: ts("2026-02-03T01:00:00.000Z")
    },
    {
      id: "ar_62",
      title: "金桂花园错峰停车优惠提示",
      summary: "近期金桂花园共享服务使用量上升，晚高峰预约需求增加约38%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "物业服务中心",
      publishedAt: "2026-02-03",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-03T02:00:00.000Z"),
      updatedAt: ts("2026-02-03T02:00:00.000Z")
    },
    {
      id: "ar_63",
      title: "桂城长者服务：膳食营养建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-03",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-03T03:00:00.000Z"),
      updatedAt: ts("2026-02-03T03:00:00.000Z")
    },
    {
      id: "ar_64",
      title: "里水街道有害垃圾集中回收简报（第64期）",
      summary: "本周在星河湾等21个点位开展联合检查，发现分类不规范7处，已整改6处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-03",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-03T04:00:00.000Z"),
      updatedAt: ts("2026-02-03T04:00:00.000Z")
    },
    {
      id: "ar_65",
      title: "翠湖雅居楼道杂物清理周报",
      summary: "本周累计受理工单17单，平均响应时长约17分钟；现场复核6项问题，已闭环4项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-03",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-03T05:00:00.000Z"),
      updatedAt: ts("2026-02-03T05:00:00.000Z")
    },
    {
      id: "ar_66",
      title: "金桂花园押金退还说明提示",
      summary: "近期金桂花园共享服务使用量上升，晚高峰预约需求增加约45%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-03",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-03T06:00:00.000Z"),
      updatedAt: ts("2026-02-03T06:00:00.000Z")
    },
    {
      id: "ar_67",
      title: "张槎长者服务：防跌倒训练课",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-03",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-03T07:00:00.000Z"),
      updatedAt: ts("2026-02-03T07:00:00.000Z")
    },
    {
      id: "ar_68",
      title: "桂城街道节能减排宣传简报（第68期）",
      summary: "本周在和顺家园等23个点位开展联合检查，发现分类不规范7处，已整改4处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-03",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-03T08:00:00.000Z"),
      updatedAt: ts("2026-02-03T08:00:00.000Z")
    },
    {
      id: "ar_69",
      title: "星河湾便民服务日周报",
      summary: "本周累计受理工单22单，平均响应时长约15分钟；现场复核3项问题，已闭环0项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "物业服务中心",
      publishedAt: "2026-02-03",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-03T09:00:00.000Z"),
      updatedAt: ts("2026-02-03T09:00:00.000Z")
    },
    {
      id: "ar_70",
      title: "翠湖雅居共享车位试运行提示",
      summary: "近期翠湖雅居共享服务使用量上升，晚高峰预约需求增加约20%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-03",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-03T10:00:00.000Z"),
      updatedAt: ts("2026-02-03T10:00:00.000Z")
    },
    {
      id: "ar_71",
      title: "张槎长者服务：用药依从性建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-03",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-03T11:00:00.000Z"),
      updatedAt: ts("2026-02-03T11:00:00.000Z")
    },
    {
      id: "ar_72",
      title: "祖庙街道低碳出行倡议简报（第72期）",
      summary: "本周在金桂花园等12个点位开展联合检查，发现分类不规范4处，已整改1处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-03",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-03T12:00:00.000Z"),
      updatedAt: ts("2026-02-03T12:00:00.000Z")
    },
    {
      id: "ar_73",
      title: "怡景苑停车秩序整治周报",
      summary: "本周累计受理工单18单，平均响应时长约18分钟；现场复核6项问题，已闭环4项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-03",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-03T13:00:00.000Z"),
      updatedAt: ts("2026-02-03T13:00:00.000Z")
    },
    {
      id: "ar_74",
      title: "怡景苑共享车位试运行提示",
      summary: "近期怡景苑共享服务使用量上升，晚高峰预约需求增加约17%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "物业服务中心",
      publishedAt: "2026-02-03",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-03T14:00:00.000Z"),
      updatedAt: ts("2026-02-03T14:00:00.000Z")
    },
    {
      id: "ar_75",
      title: "张槎长者服务：居家康复动作",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "健康管理中心",
      publishedAt: "2026-02-03",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-03T15:00:00.000Z"),
      updatedAt: ts("2026-02-03T15:00:00.000Z")
    },
    {
      id: "ar_76",
      title: "大沥街道有害垃圾集中回收简报（第76期）",
      summary: "本周在海景新城等18个点位开展联合检查，发现分类不规范2处，已整改1处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-03",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-03T16:00:00.000Z"),
      updatedAt: ts("2026-02-03T16:00:00.000Z")
    },
    {
      id: "ar_77",
      title: "阳光里夜间巡逻通报周报",
      summary: "本周累计受理工单11单，平均响应时长约21分钟；现场复核11项问题，已闭环8项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "物业服务中心",
      publishedAt: "2026-02-03",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-03T17:00:00.000Z"),
      updatedAt: ts("2026-02-03T17:00:00.000Z")
    },
    {
      id: "ar_78",
      title: "阳光里共享物品借还规则提示",
      summary: "近期阳光里共享服务使用量上升，晚高峰预约需求增加约10%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-03",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-03T18:00:00.000Z"),
      updatedAt: ts("2026-02-03T18:00:00.000Z")
    },
    {
      id: "ar_79",
      title: "里水长者服务：冬春季呼吸道防护",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-03",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-03T19:00:00.000Z"),
      updatedAt: ts("2026-02-03T19:00:00.000Z")
    },
    {
      id: "ar_80",
      title: "张槎街道节能减排宣传简报（第80期）",
      summary: "本周在金桂花园等13个点位开展联合检查，发现分类不规范2处，已整改0处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-03",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-03T20:00:00.000Z"),
      updatedAt: ts("2026-02-03T20:00:00.000Z")
    },
    {
      id: "ar_81",
      title: "和顺家园文明养犬宣传周报",
      summary: "本周累计受理工单12单，平均响应时长约24分钟；现场复核8项问题，已闭环7项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-03",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-03T21:00:00.000Z"),
      updatedAt: ts("2026-02-03T21:00:00.000Z")
    },
    {
      id: "ar_82",
      title: "和顺家园共享雨伞投放提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约29%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-03",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-03T22:00:00.000Z"),
      updatedAt: ts("2026-02-03T22:00:00.000Z")
    },
    {
      id: "ar_83",
      title: "大沥长者服务：居家康复动作",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-03",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-03T23:00:00.000Z"),
      updatedAt: ts("2026-02-03T23:00:00.000Z")
    },
    {
      id: "ar_84",
      title: "大沥街道小区投放点整治简报（第84期）",
      summary: "本周在翠湖雅居等22个点位开展联合检查，发现分类不规范13处，已整改11处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-04",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-04T00:00:00.000Z"),
      updatedAt: ts("2026-02-04T00:00:00.000Z")
    },
    {
      id: "ar_85",
      title: "金桂花园消防通道排查周报",
      summary: "本周累计受理工单13单，平均响应时长约28分钟；现场复核4项问题，已闭环1项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-04",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-04T01:00:00.000Z"),
      updatedAt: ts("2026-02-04T01:00:00.000Z")
    },
    {
      id: "ar_86",
      title: "和顺家园共享雨伞投放提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约26%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "物业服务中心",
      publishedAt: "2026-02-04",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-04T02:00:00.000Z"),
      updatedAt: ts("2026-02-04T02:00:00.000Z")
    },
    {
      id: "ar_87",
      title: "大沥长者服务：用药依从性建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "长者服务站",
      publishedAt: "2026-02-04",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-04T03:00:00.000Z"),
      updatedAt: ts("2026-02-04T03:00:00.000Z")
    },
    {
      id: "ar_88",
      title: "大沥街道餐厨垃圾减量简报（第88期）",
      summary: "本周在海景新城等20个点位开展联合检查，发现分类不规范13处，已整改11处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-04",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-04T04:00:00.000Z"),
      updatedAt: ts("2026-02-04T04:00:00.000Z")
    },
    {
      id: "ar_89",
      title: "海景新城物业工单响应周报",
      summary: "本周累计受理工单18单，平均响应时长约27分钟；现场复核8项问题，已闭环6项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "街道办",
      publishedAt: "2026-02-04",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-04T05:00:00.000Z"),
      updatedAt: ts("2026-02-04T05:00:00.000Z")
    },
    {
      id: "ar_90",
      title: "和顺家园押金退还说明提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约47%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-04",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-04T06:00:00.000Z"),
      updatedAt: ts("2026-02-04T06:00:00.000Z")
    },
    {
      id: "ar_91",
      title: "张槎长者服务：冬春季呼吸道防护",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-04",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-04T07:00:00.000Z"),
      updatedAt: ts("2026-02-04T07:00:00.000Z")
    },
    {
      id: "ar_92",
      title: "南庄街道厨余处理台账简报（第92期）",
      summary: "本周在海景新城等11个点位开展联合检查，发现分类不规范4处，已整改2处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-04",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-04T08:00:00.000Z"),
      updatedAt: ts("2026-02-04T08:00:00.000Z")
    },
    {
      id: "ar_93",
      title: "星河湾停车秩序整治周报",
      summary: "本周累计受理工单11单，平均响应时长约18分钟；现场复核7项问题，已闭环5项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-04",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-04T09:00:00.000Z"),
      updatedAt: ts("2026-02-04T09:00:00.000Z")
    },
    {
      id: "ar_94",
      title: "星河湾共享车位试运行提示",
      summary: "近期星河湾共享服务使用量上升，晚高峰预约需求增加约35%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-04",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-04T10:00:00.000Z"),
      updatedAt: ts("2026-02-04T10:00:00.000Z")
    },
    {
      id: "ar_95",
      title: "桂城长者服务：防跌倒训练课",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "长者服务站",
      publishedAt: "2026-02-04",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-04T11:00:00.000Z"),
      updatedAt: ts("2026-02-04T11:00:00.000Z")
    },
    {
      id: "ar_96",
      title: "西樵街道垃圾分类督导简报（第96期）",
      summary: "本周在和顺家园等19个点位开展联合检查，发现分类不规范3处，已整改0处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-04",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-04T12:00:00.000Z"),
      updatedAt: ts("2026-02-04T12:00:00.000Z")
    },
    {
      id: "ar_97",
      title: "翠湖雅居文明养犬宣传周报",
      summary: "本周累计受理工单10单，平均响应时长约23分钟；现场复核9项问题，已闭环6项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "街道办",
      publishedAt: "2026-02-04",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-04T13:00:00.000Z"),
      updatedAt: ts("2026-02-04T13:00:00.000Z")
    },
    {
      id: "ar_98",
      title: "翠湖雅居押金退还说明提示",
      summary: "近期翠湖雅居共享服务使用量上升，晚高峰预约需求增加约44%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-04",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-04T14:00:00.000Z"),
      updatedAt: ts("2026-02-04T14:00:00.000Z")
    },
    {
      id: "ar_99",
      title: "大沥长者服务：膳食营养建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "长者服务站",
      publishedAt: "2026-02-04",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-04T15:00:00.000Z"),
      updatedAt: ts("2026-02-04T15:00:00.000Z")
    },
    {
      id: "ar_100",
      title: "祖庙街道小区投放点整治简报（第100期）",
      summary: "本周在和顺家园等19个点位开展联合检查，发现分类不规范9处，已整改7处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-04",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-04T16:00:00.000Z"),
      updatedAt: ts("2026-02-04T16:00:00.000Z")
    },
    {
      id: "ar_101",
      title: "怡景苑停车秩序整治周报",
      summary: "本周累计受理工单7单，平均响应时长约10分钟；现场复核7项问题，已闭环6项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-04",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-04T17:00:00.000Z"),
      updatedAt: ts("2026-02-04T17:00:00.000Z")
    },
    {
      id: "ar_102",
      title: "金桂花园设备巡检通告提示",
      summary: "近期金桂花园共享服务使用量上升，晚高峰预约需求增加约32%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-04",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-04T18:00:00.000Z"),
      updatedAt: ts("2026-02-04T18:00:00.000Z")
    },
    {
      id: "ar_103",
      title: "里水长者服务：居家康复动作",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-04",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-04T19:00:00.000Z"),
      updatedAt: ts("2026-02-04T19:00:00.000Z")
    },
    {
      id: "ar_104",
      title: "桂城街道小区投放点整治简报（第104期）",
      summary: "本周在金桂花园等10个点位开展联合检查，发现分类不规范4处，已整改3处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-04",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-04T20:00:00.000Z"),
      updatedAt: ts("2026-02-04T20:00:00.000Z")
    },
    {
      id: "ar_105",
      title: "星河湾文明养犬宣传周报",
      summary: "本周累计受理工单10单，平均响应时长约17分钟；现场复核12项问题，已闭环10项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-04",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-04T21:00:00.000Z"),
      updatedAt: ts("2026-02-04T21:00:00.000Z")
    },
    {
      id: "ar_106",
      title: "星河湾错峰停车优惠提示",
      summary: "近期星河湾共享服务使用量上升，晚高峰预约需求增加约23%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-04",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-04T22:00:00.000Z"),
      updatedAt: ts("2026-02-04T22:00:00.000Z")
    },
    {
      id: "ar_107",
      title: "张槎长者服务：用药依从性建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-04",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-04T23:00:00.000Z"),
      updatedAt: ts("2026-02-04T23:00:00.000Z")
    },
    {
      id: "ar_108",
      title: "西樵街道河涌巡查简报（第108期）",
      summary: "本周在星河湾等9个点位开展联合检查，发现分类不规范10处，已整改7处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-05",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-05T00:00:00.000Z"),
      updatedAt: ts("2026-02-05T00:00:00.000Z")
    },
    {
      id: "ar_109",
      title: "阳光里电梯维保提醒周报",
      summary: "本周累计受理工单7单，平均响应时长约8分钟；现场复核10项问题，已闭环7项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "街道办",
      publishedAt: "2026-02-05",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-05T01:00:00.000Z"),
      updatedAt: ts("2026-02-05T01:00:00.000Z")
    },
    {
      id: "ar_110",
      title: "海景新城错峰停车优惠提示",
      summary: "近期海景新城共享服务使用量上升，晚高峰预约需求增加约38%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-05",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-05T02:00:00.000Z"),
      updatedAt: ts("2026-02-05T02:00:00.000Z")
    },
    {
      id: "ar_111",
      title: "大沥长者服务：居家康复动作",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-05",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-05T03:00:00.000Z"),
      updatedAt: ts("2026-02-05T03:00:00.000Z")
    },
    {
      id: "ar_112",
      title: "大沥街道低碳出行倡议简报（第112期）",
      summary: "本周在金桂花园等14个点位开展联合检查，发现分类不规范4处，已整改3处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-05",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-05T04:00:00.000Z"),
      updatedAt: ts("2026-02-05T04:00:00.000Z")
    },
    {
      id: "ar_113",
      title: "翠湖雅居夜间巡逻通报周报",
      summary: "本周累计受理工单12单，平均响应时长约9分钟；现场复核3项问题，已闭环1项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-05",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-05T05:00:00.000Z"),
      updatedAt: ts("2026-02-05T05:00:00.000Z")
    },
    {
      id: "ar_114",
      title: "怡景苑设备巡检通告提示",
      summary: "近期怡景苑共享服务使用量上升，晚高峰预约需求增加约22%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-05",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-05T06:00:00.000Z"),
      updatedAt: ts("2026-02-05T06:00:00.000Z")
    },
    {
      id: "ar_115",
      title: "张槎长者服务：防跌倒训练课",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-05",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-05T07:00:00.000Z"),
      updatedAt: ts("2026-02-05T07:00:00.000Z")
    },
    {
      id: "ar_116",
      title: "大沥街道低碳出行倡议简报（第116期）",
      summary: "本周在翠湖雅居等23个点位开展联合检查，发现分类不规范5处，已整改3处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-05",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-05T08:00:00.000Z"),
      updatedAt: ts("2026-02-05T08:00:00.000Z")
    },
    {
      id: "ar_117",
      title: "翠湖雅居夜间巡逻通报周报",
      summary: "本周累计受理工单7单，平均响应时长约12分钟；现场复核10项问题，已闭环7项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-05",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-05T09:00:00.000Z"),
      updatedAt: ts("2026-02-05T09:00:00.000Z")
    },
    {
      id: "ar_118",
      title: "海景新城异常占位处理提示",
      summary: "近期海景新城共享服务使用量上升，晚高峰预约需求增加约33%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-05",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-05T10:00:00.000Z"),
      updatedAt: ts("2026-02-05T10:00:00.000Z")
    },
    {
      id: "ar_119",
      title: "张槎长者服务：防跌倒训练课",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-05",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-05T11:00:00.000Z"),
      updatedAt: ts("2026-02-05T11:00:00.000Z")
    },
    {
      id: "ar_120",
      title: "大沥街道有害垃圾集中回收简报（第120期）",
      summary: "本周在金桂花园等10个点位开展联合检查，发现分类不规范10处，已整改9处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-05",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-05T12:00:00.000Z"),
      updatedAt: ts("2026-02-05T12:00:00.000Z")
    },
    {
      id: "ar_121",
      title: "阳光里电梯维保提醒周报",
      summary: "本周累计受理工单12单，平均响应时长约31分钟；现场复核6项问题，已闭环3项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-05",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-05T13:00:00.000Z"),
      updatedAt: ts("2026-02-05T13:00:00.000Z")
    },
    {
      id: "ar_122",
      title: "和顺家园停车预约高峰提示提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约13%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-05",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-05T14:00:00.000Z"),
      updatedAt: ts("2026-02-05T14:00:00.000Z")
    },
    {
      id: "ar_123",
      title: "张槎长者服务：睡眠管理小贴士",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-05",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-05T15:00:00.000Z"),
      updatedAt: ts("2026-02-05T15:00:00.000Z")
    },
    {
      id: "ar_124",
      title: "西樵街道垃圾分类督导简报（第124期）",
      summary: "本周在金桂花园等7个点位开展联合检查，发现分类不规范13处，已整改10处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-05",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-05T16:00:00.000Z"),
      updatedAt: ts("2026-02-05T16:00:00.000Z")
    },
    {
      id: "ar_125",
      title: "阳光里便民服务日周报",
      summary: "本周累计受理工单22单，平均响应时长约21分钟；现场复核2项问题，已闭环0项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-05",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-05T17:00:00.000Z"),
      updatedAt: ts("2026-02-05T17:00:00.000Z")
    },
    {
      id: "ar_126",
      title: "锦绣华庭停车预约高峰提示提示",
      summary: "近期锦绣华庭共享服务使用量上升，晚高峰预约需求增加约14%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-05",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-05T18:00:00.000Z"),
      updatedAt: ts("2026-02-05T18:00:00.000Z")
    },
    {
      id: "ar_127",
      title: "桂城长者服务：睡眠管理小贴士",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "长者服务站",
      publishedAt: "2026-02-05",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-05T19:00:00.000Z"),
      updatedAt: ts("2026-02-05T19:00:00.000Z")
    },
    {
      id: "ar_128",
      title: "张槎街道河涌巡查简报（第128期）",
      summary: "本周在和顺家园等15个点位开展联合检查，发现分类不规范10处，已整改7处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-05",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-05T20:00:00.000Z"),
      updatedAt: ts("2026-02-05T20:00:00.000Z")
    },
    {
      id: "ar_129",
      title: "怡景苑楼道杂物清理周报",
      summary: "本周累计受理工单22单，平均响应时长约10分钟；现场复核3项问题，已闭环0项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-05",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-05T21:00:00.000Z"),
      updatedAt: ts("2026-02-05T21:00:00.000Z")
    },
    {
      id: "ar_130",
      title: "海景新城共享仓储管理提示",
      summary: "近期海景新城共享服务使用量上升，晚高峰预约需求增加约27%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-05",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-05T22:00:00.000Z"),
      updatedAt: ts("2026-02-05T22:00:00.000Z")
    },
    {
      id: "ar_131",
      title: "里水长者服务：睡眠管理小贴士",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-05",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-05T23:00:00.000Z"),
      updatedAt: ts("2026-02-05T23:00:00.000Z")
    },
    {
      id: "ar_132",
      title: "南庄街道河涌巡查简报（第132期）",
      summary: "本周在海景新城等10个点位开展联合检查，发现分类不规范11处，已整改9处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "城管发布",
      publishedAt: "2026-02-06",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-06T00:00:00.000Z"),
      updatedAt: ts("2026-02-06T00:00:00.000Z")
    },
    {
      id: "ar_133",
      title: "和顺家园文明养犬宣传周报",
      summary: "本周累计受理工单8单，平均响应时长约25分钟；现场复核8项问题，已闭环7项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-06",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-06T01:00:00.000Z"),
      updatedAt: ts("2026-02-06T01:00:00.000Z")
    },
    {
      id: "ar_134",
      title: "阳光里异常占位处理提示",
      summary: "近期阳光里共享服务使用量上升，晚高峰预约需求增加约24%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "物业服务中心",
      publishedAt: "2026-02-06",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-06T02:00:00.000Z"),
      updatedAt: ts("2026-02-06T02:00:00.000Z")
    },
    {
      id: "ar_135",
      title: "桂城长者服务：冬春季呼吸道防护",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "长者服务站",
      publishedAt: "2026-02-06",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-06T03:00:00.000Z"),
      updatedAt: ts("2026-02-06T03:00:00.000Z")
    },
    {
      id: "ar_136",
      title: "祖庙街道河涌巡查简报（第136期）",
      summary: "本周在阳光里等9个点位开展联合检查，发现分类不规范2处，已整改0处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-06",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-06T04:00:00.000Z"),
      updatedAt: ts("2026-02-06T04:00:00.000Z")
    },
    {
      id: "ar_137",
      title: "翠湖雅居便民服务日周报",
      summary: "本周累计受理工单22单，平均响应时长约27分钟；现场复核13项问题，已闭环11项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-06",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-06T05:00:00.000Z"),
      updatedAt: ts("2026-02-06T05:00:00.000Z")
    },
    {
      id: "ar_138",
      title: "和顺家园异常占位处理提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约38%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-06",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-06T06:00:00.000Z"),
      updatedAt: ts("2026-02-06T06:00:00.000Z")
    },
    {
      id: "ar_139",
      title: "里水长者服务：膳食营养建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-06",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-06T07:00:00.000Z"),
      updatedAt: ts("2026-02-06T07:00:00.000Z")
    },
    {
      id: "ar_140",
      title: "南庄街道有害垃圾集中回收简报（第140期）",
      summary: "本周在金桂花园等17个点位开展联合检查，发现分类不规范4处，已整改1处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-06",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-06T08:00:00.000Z"),
      updatedAt: ts("2026-02-06T08:00:00.000Z")
    },
    {
      id: "ar_141",
      title: "星河湾便民服务日周报",
      summary: "本周累计受理工单6单，平均响应时长约26分钟；现场复核8项问题，已闭环6项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-06",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-06T09:00:00.000Z"),
      updatedAt: ts("2026-02-06T09:00:00.000Z")
    },
    {
      id: "ar_142",
      title: "和顺家园共享车位试运行提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约30%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-06",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-06T10:00:00.000Z"),
      updatedAt: ts("2026-02-06T10:00:00.000Z")
    },
    {
      id: "ar_143",
      title: "桂城长者服务：血压自测指南",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "健康管理中心",
      publishedAt: "2026-02-06",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-06T11:00:00.000Z"),
      updatedAt: ts("2026-02-06T11:00:00.000Z")
    },
    {
      id: "ar_144",
      title: "里水街道餐厨垃圾减量简报（第144期）",
      summary: "本周在海景新城等23个点位开展联合检查，发现分类不规范5处，已整改2处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "城管发布",
      publishedAt: "2026-02-06",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-06T12:00:00.000Z"),
      updatedAt: ts("2026-02-06T12:00:00.000Z")
    },
    {
      id: "ar_145",
      title: "金桂花园消防通道排查周报",
      summary: "本周累计受理工单6单，平均响应时长约29分钟；现场复核5项问题，已闭环4项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "街道办",
      publishedAt: "2026-02-06",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-06T13:00:00.000Z"),
      updatedAt: ts("2026-02-06T13:00:00.000Z")
    },
    {
      id: "ar_146",
      title: "阳光里异常占位处理提示",
      summary: "近期阳光里共享服务使用量上升，晚高峰预约需求增加约11%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-06",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-06T14:00:00.000Z"),
      updatedAt: ts("2026-02-06T14:00:00.000Z")
    },
    {
      id: "ar_147",
      title: "祖庙长者服务：用药依从性建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-06",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-06T15:00:00.000Z"),
      updatedAt: ts("2026-02-06T15:00:00.000Z")
    },
    {
      id: "ar_148",
      title: "里水街道小区投放点整治简报（第148期）",
      summary: "本周在阳光里等18个点位开展联合检查，发现分类不规范9处，已整改7处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-06",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-06T16:00:00.000Z"),
      updatedAt: ts("2026-02-06T16:00:00.000Z")
    },
    {
      id: "ar_149",
      title: "金桂花园电梯维保提醒周报",
      summary: "本周累计受理工单18单，平均响应时长约10分钟；现场复核2项问题，已闭环1项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-06",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-06T17:00:00.000Z"),
      updatedAt: ts("2026-02-06T17:00:00.000Z")
    },
    {
      id: "ar_150",
      title: "海景新城异常占位处理提示",
      summary: "近期海景新城共享服务使用量上升，晚高峰预约需求增加约22%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-06",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-06T18:00:00.000Z"),
      updatedAt: ts("2026-02-06T18:00:00.000Z")
    },
    {
      id: "ar_151",
      title: "桂城长者服务：血压自测指南",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-06",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-06T19:00:00.000Z"),
      updatedAt: ts("2026-02-06T19:00:00.000Z")
    },
    {
      id: "ar_152",
      title: "西樵街道小区投放点整治简报（第152期）",
      summary: "本周在锦绣华庭等11个点位开展联合检查，发现分类不规范3处，已整改2处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-06",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-06T20:00:00.000Z"),
      updatedAt: ts("2026-02-06T20:00:00.000Z")
    },
    {
      id: "ar_153",
      title: "海景新城电梯维保提醒周报",
      summary: "本周累计受理工单9单，平均响应时长约28分钟；现场复核2项问题，已闭环0项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "街道办",
      publishedAt: "2026-02-06",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-06T21:00:00.000Z"),
      updatedAt: ts("2026-02-06T21:00:00.000Z")
    },
    {
      id: "ar_154",
      title: "怡景苑共享工具箱上新提示",
      summary: "近期怡景苑共享服务使用量上升，晚高峰预约需求增加约47%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-06",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-06T22:00:00.000Z"),
      updatedAt: ts("2026-02-06T22:00:00.000Z")
    },
    {
      id: "ar_155",
      title: "狮山长者服务：膳食营养建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-06",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-06T23:00:00.000Z"),
      updatedAt: ts("2026-02-06T23:00:00.000Z")
    },
    {
      id: "ar_156",
      title: "桂城街道垃圾分类督导简报（第156期）",
      summary: "本周在锦绣华庭等6个点位开展联合检查，发现分类不规范7处，已整改6处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-07",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-07T00:00:00.000Z"),
      updatedAt: ts("2026-02-07T00:00:00.000Z")
    },
    {
      id: "ar_157",
      title: "海景新城楼道杂物清理周报",
      summary: "本周累计受理工单16单，平均响应时长约22分钟；现场复核9项问题，已闭环7项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "街道办",
      publishedAt: "2026-02-07",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-07T01:00:00.000Z"),
      updatedAt: ts("2026-02-07T01:00:00.000Z")
    },
    {
      id: "ar_158",
      title: "星河湾错峰停车优惠提示",
      summary: "近期星河湾共享服务使用量上升，晚高峰预约需求增加约20%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "物业服务中心",
      publishedAt: "2026-02-07",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-07T02:00:00.000Z"),
      updatedAt: ts("2026-02-07T02:00:00.000Z")
    },
    {
      id: "ar_159",
      title: "桂城长者服务：防跌倒训练课",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-07",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-07T03:00:00.000Z"),
      updatedAt: ts("2026-02-07T03:00:00.000Z")
    },
    {
      id: "ar_160",
      title: "桂城街道河涌巡查简报（第160期）",
      summary: "本周在金桂花园等23个点位开展联合检查，发现分类不规范8处，已整改7处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-07",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-07T04:00:00.000Z"),
      updatedAt: ts("2026-02-07T04:00:00.000Z")
    },
    {
      id: "ar_161",
      title: "海景新城便民服务日周报",
      summary: "本周累计受理工单8单，平均响应时长约17分钟；现场复核2项问题，已闭环0项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-07",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-07T05:00:00.000Z"),
      updatedAt: ts("2026-02-07T05:00:00.000Z")
    },
    {
      id: "ar_162",
      title: "阳光里停车预约高峰提示提示",
      summary: "近期阳光里共享服务使用量上升，晚高峰预约需求增加约32%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-07",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-07T06:00:00.000Z"),
      updatedAt: ts("2026-02-07T06:00:00.000Z")
    },
    {
      id: "ar_163",
      title: "南庄长者服务：慢病随访提醒",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-07",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-07T07:00:00.000Z"),
      updatedAt: ts("2026-02-07T07:00:00.000Z")
    },
    {
      id: "ar_164",
      title: "狮山街道节能减排宣传简报（第164期）",
      summary: "本周在阳光里等22个点位开展联合检查，发现分类不规范11处，已整改10处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "市生态环境局",
      publishedAt: "2026-02-07",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-07T08:00:00.000Z"),
      updatedAt: ts("2026-02-07T08:00:00.000Z")
    },
    {
      id: "ar_165",
      title: "阳光里电梯维保提醒周报",
      summary: "本周累计受理工单13单，平均响应时长约22分钟；现场复核6项问题，已闭环5项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "物业服务中心",
      publishedAt: "2026-02-07",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-07T09:00:00.000Z"),
      updatedAt: ts("2026-02-07T09:00:00.000Z")
    },
    {
      id: "ar_166",
      title: "和顺家园共享工具箱上新提示",
      summary: "近期和顺家园共享服务使用量上升，晚高峰预约需求增加约47%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "物业服务中心",
      publishedAt: "2026-02-07",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-07T10:00:00.000Z"),
      updatedAt: ts("2026-02-07T10:00:00.000Z")
    },
    {
      id: "ar_167",
      title: "大沥长者服务：睡眠管理小贴士",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-07",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-07T11:00:00.000Z"),
      updatedAt: ts("2026-02-07T11:00:00.000Z")
    },
    {
      id: "ar_168",
      title: "狮山街道有害垃圾集中回收简报（第168期）",
      summary: "本周在金桂花园等14个点位开展联合检查，发现分类不规范12处，已整改9处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-07",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-07T12:00:00.000Z"),
      updatedAt: ts("2026-02-07T12:00:00.000Z")
    },
    {
      id: "ar_169",
      title: "锦绣华庭社区义诊预告周报",
      summary: "本周累计受理工单10单，平均响应时长约15分钟；现场复核5项问题，已闭环3项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-07",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-07T13:00:00.000Z"),
      updatedAt: ts("2026-02-07T13:00:00.000Z")
    },
    {
      id: "ar_170",
      title: "海景新城共享仓储管理提示",
      summary: "近期海景新城共享服务使用量上升，晚高峰预约需求增加约27%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-07",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-07T14:00:00.000Z"),
      updatedAt: ts("2026-02-07T14:00:00.000Z")
    },
    {
      id: "ar_171",
      title: "南庄长者服务：血压自测指南",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "健康管理中心",
      publishedAt: "2026-02-07",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-07T15:00:00.000Z"),
      updatedAt: ts("2026-02-07T15:00:00.000Z")
    },
    {
      id: "ar_172",
      title: "里水街道节能减排宣传简报（第172期）",
      summary: "本周在阳光里等20个点位开展联合检查，发现分类不规范10处，已整改7处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "社区环保志愿队",
      publishedAt: "2026-02-07",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-07T16:00:00.000Z"),
      updatedAt: ts("2026-02-07T16:00:00.000Z")
    },
    {
      id: "ar_173",
      title: "怡景苑楼道杂物清理周报",
      summary: "本周累计受理工单11单，平均响应时长约27分钟；现场复核2项问题，已闭环0项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区服务站",
      publishedAt: "2026-02-07",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-07T17:00:00.000Z"),
      updatedAt: ts("2026-02-07T17:00:00.000Z")
    },
    {
      id: "ar_174",
      title: "阳光里押金退还说明提示",
      summary: "近期阳光里共享服务使用量上升，晚高峰预约需求增加约10%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "共享运营小组",
      publishedAt: "2026-02-07",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-07T18:00:00.000Z"),
      updatedAt: ts("2026-02-07T18:00:00.000Z")
    },
    {
      id: "ar_175",
      title: "西樵长者服务：冬春季呼吸道防护",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "社区卫生服务中心",
      publishedAt: "2026-02-07",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-07T19:00:00.000Z"),
      updatedAt: ts("2026-02-07T19:00:00.000Z")
    },
    {
      id: "ar_176",
      title: "狮山街道低碳出行倡议简报（第176期）",
      summary: "本周在怡景苑等15个点位开展联合检查，发现分类不规范3处，已整改2处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "城管发布",
      publishedAt: "2026-02-07",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-07T20:00:00.000Z"),
      updatedAt: ts("2026-02-07T20:00:00.000Z")
    },
    {
      id: "ar_177",
      title: "翠湖雅居文明养犬宣传周报",
      summary: "本周累计受理工单13单，平均响应时长约13分钟；现场复核4项问题，已闭环1项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "物业服务中心",
      publishedAt: "2026-02-07",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-07T21:00:00.000Z"),
      updatedAt: ts("2026-02-07T21:00:00.000Z")
    },
    {
      id: "ar_178",
      title: "怡景苑共享车位试运行提示",
      summary: "近期怡景苑共享服务使用量上升，晚高峰预约需求增加约42%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "停车运营方",
      publishedAt: "2026-02-07",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-07T22:00:00.000Z"),
      updatedAt: ts("2026-02-07T22:00:00.000Z")
    },
    {
      id: "ar_179",
      title: "南庄长者服务：用药依从性建议",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-07",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-07T23:00:00.000Z"),
      updatedAt: ts("2026-02-07T23:00:00.000Z")
    },
    {
      id: "ar_180",
      title: "南庄街道餐厨垃圾减量简报（第180期）",
      summary: "本周在阳光里等12个点位开展联合检查，发现分类不规范2处，已整改0处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-08",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-08T00:00:00.000Z"),
      updatedAt: ts("2026-02-08T00:00:00.000Z")
    },
    {
      id: "ar_181",
      title: "阳光里充电桩管理周报",
      summary: "本周累计受理工单23单，平均响应时长约25分钟；现场复核2项问题，已闭环0项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "社区居委会",
      publishedAt: "2026-02-08",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-08T01:00:00.000Z"),
      updatedAt: ts("2026-02-08T01:00:00.000Z")
    },
    {
      id: "ar_182",
      title: "海景新城错峰停车优惠提示",
      summary: "近期海景新城共享服务使用量上升，晚高峰预约需求增加约38%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-08",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-08T02:00:00.000Z"),
      updatedAt: ts("2026-02-08T02:00:00.000Z")
    },
    {
      id: "ar_183",
      title: "祖庙长者服务：睡眠管理小贴士",
      summary: "结合随访数据，本周重点提醒血压、血糖管理和规律运动。建议每日固定时间自测记录，按医嘱用药；如出现头晕、胸闷等不适，及时联系家医团队或就近就医。",
      source: "家医团队",
      publishedAt: "2026-02-08",
      scene: "养老",
      coverUrl: "https://picsum.photos/id/1062/1200/800.jpg",
      createdAt: ts("2026-02-08T03:00:00.000Z"),
      updatedAt: ts("2026-02-08T03:00:00.000Z")
    },
    {
      id: "ar_184",
      title: "大沥街道厨余处理台账简报（第184期）",
      summary: "本周在锦绣华庭等23个点位开展联合检查，发现分类不规范5处，已整改3处。建议居民将电池、灯管等有害垃圾单独投放，厨余垃圾尽量沥干后再投放。",
      source: "环卫服务中心",
      publishedAt: "2026-02-08",
      scene: "环保",
      coverUrl: "https://picsum.photos/id/1076/1200/800.jpg",
      createdAt: ts("2026-02-08T04:00:00.000Z"),
      updatedAt: ts("2026-02-08T04:00:00.000Z")
    },
    {
      id: "ar_185",
      title: "阳光里充电桩管理周报",
      summary: "本周累计受理工单11单，平均响应时长约26分钟；现场复核4项问题，已闭环2项。请留意楼道堆放、私拉电线等安全隐患，发现问题可在平台提交工单。",
      source: "物业服务中心",
      publishedAt: "2026-02-08",
      scene: "社区",
      coverUrl: "https://picsum.photos/id/1011/1200/800.jpg",
      createdAt: ts("2026-02-08T05:00:00.000Z"),
      updatedAt: ts("2026-02-08T05:00:00.000Z")
    },
    {
      id: "ar_186",
      title: "星河湾错峰停车优惠提示",
      summary: "近期星河湾共享服务使用量上升，晚高峰预约需求增加约15%。建议错峰预约，按时归还共享物品并保持完好；如遇异常占位或设备故障，可在“共享模块”发起报修。",
      source: "社区共享平台",
      publishedAt: "2026-02-08",
      scene: "共享",
      coverUrl: "https://picsum.photos/id/1056/1200/800.jpg",
      createdAt: ts("2026-02-08T06:00:00.000Z"),
      updatedAt: ts("2026-02-08T06:00:00.000Z")
    }

  ],

  garbageItems: [
    {
      id: "gi_1",
      name: "香蕉皮",
      category: "厨余垃圾",
      suggestion: "沥干水分后投放",
      details: "可降解有机垃圾，可用于堆肥处理。",
      createdAt: ts("2026-01-10T09:00:00+08:00"),
      updatedAt: ts("2026-02-12T10:00:00+08:00")
    },
    {
      id: "gi_2",
      name: "废旧电池",
      category: "有害垃圾",
      suggestion: "投入有害垃圾专用回收点",
      details: "含重金属，禁止混入其他垃圾。",
      createdAt: ts("2026-01-10T09:05:00+08:00"),
      updatedAt: ts("2026-02-12T10:05:00+08:00")
    },
    {
      id: "gi_3",
      name: "塑料饮料瓶",
      category: "可回收物",
      suggestion: "冲洗后压扁投放",
      details: "PET 材质，回收价值高。",
      createdAt: ts("2026-01-10T09:10:00+08:00"),
      updatedAt: ts("2026-02-12T10:10:00+08:00")
    },
    {
      id: "gi_4",
      name: "一次性纸杯",
      category: "其他垃圾",
      suggestion: "直接投入其他垃圾桶",
      details: "多数纸杯带塑膜，难以再生回收。",
      createdAt: ts("2026-01-10T09:15:00+08:00"),
      updatedAt: ts("2026-02-12T10:15:00+08:00")
    },
    {
      id: "gi_5",
      name: "过期药品",
      category: "有害垃圾",
      suggestion: "交到社区药品回收箱",
      details: "避免随生活垃圾处理，防止污染水体。",
      createdAt: ts("2026-01-10T09:20:00+08:00"),
      updatedAt: ts("2026-02-12T10:20:00+08:00")
    },
    {
      id: "gi_6",
      name: "玻璃瓶",
      category: "可回收物",
      suggestion: "轻放投放回收桶",
      details: "如已破碎，建议包裹后再投放并标注防割伤。",
      createdAt: ts("2026-01-30T16:30:00.000Z"),
      updatedAt: ts("2026-01-30T16:30:00.000Z")
    },
    {
      id: "gi_7",
      name: "废旧电池",
      category: "有害垃圾",
      suggestion: "投放到有害垃圾回收点",
      details: "含重金属，禁止随生活垃圾混投。",
      createdAt: ts("2026-01-30T17:00:00.000Z"),
      updatedAt: ts("2026-01-30T17:00:00.000Z")
    },
    {
      id: "gi_8",
      name: "过期药品",
      category: "有害垃圾",
      suggestion: "交到药品回收箱/点",
      details: "包装与药片一并回收，避免污染水体与土壤。",
      createdAt: ts("2026-01-30T17:30:00.000Z"),
      updatedAt: ts("2026-01-30T17:30:00.000Z")
    },
    {
      id: "gi_9",
      name: "卫生纸",
      category: "其他垃圾",
      suggestion: "直接投放其他垃圾桶",
      details: "纤维短且易污染，不适合回收。",
      createdAt: ts("2026-01-30T18:00:00.000Z"),
      updatedAt: ts("2026-01-30T18:00:00.000Z")
    },
    {
      id: "gi_10",
      name: "过期药品",
      category: "有害垃圾",
      suggestion: "交到药品回收箱/点",
      details: "包装与药片一并回收，避免污染水体与土壤。",
      createdAt: ts("2026-01-30T18:30:00.000Z"),
      updatedAt: ts("2026-01-30T18:30:00.000Z")
    },
    {
      id: "gi_11",
      name: "陶瓷碎片",
      category: "其他垃圾",
      suggestion: "包裹防割后投放",
      details: "避免划伤清运人员，可用硬纸包裹并贴提示。",
      createdAt: ts("2026-01-30T19:00:00.000Z"),
      updatedAt: ts("2026-01-30T19:00:00.000Z")
    },
    {
      id: "gi_12",
      name: "一次性餐盒（有油污）",
      category: "其他垃圾",
      suggestion: "沥干残渣后投放",
      details: "油污重的塑料/纸质餐盒回收价值低，按其他垃圾处理。",
      createdAt: ts("2026-01-30T19:30:00.000Z"),
      updatedAt: ts("2026-01-30T19:30:00.000Z")
    },
    {
      id: "gi_13",
      name: "一次性餐盒（有油污）",
      category: "其他垃圾",
      suggestion: "沥干残渣后投放",
      details: "油污重的塑料/纸质餐盒回收价值低，按其他垃圾处理。",
      createdAt: ts("2026-01-30T20:00:00.000Z"),
      updatedAt: ts("2026-01-30T20:00:00.000Z")
    },
    {
      id: "gi_14",
      name: "水果皮（橙皮/西瓜皮）",
      category: "厨余垃圾",
      suggestion: "直接投放厨余桶",
      details: "属于易腐有机物，可与其他厨余一起处理。",
      createdAt: ts("2026-01-30T20:30:00.000Z"),
      updatedAt: ts("2026-01-30T20:30:00.000Z")
    },
    {
      id: "gi_15",
      name: "剩饭剩菜",
      category: "厨余垃圾",
      suggestion: "沥干水分后投放",
      details: "建议使用厨余袋收集，避免汤汁外漏造成异味。",
      createdAt: ts("2026-01-30T21:00:00.000Z"),
      updatedAt: ts("2026-01-30T21:00:00.000Z")
    },
    {
      id: "gi_16",
      name: "纸箱",
      category: "可回收物",
      suggestion: "压平捆扎后投放",
      details: "尽量保持干燥，减少油污污染回收价值。",
      createdAt: ts("2026-01-30T21:30:00.000Z"),
      updatedAt: ts("2026-01-30T21:30:00.000Z")
    },
    {
      id: "gi_17",
      name: "水果皮（橙皮/西瓜皮）",
      category: "厨余垃圾",
      suggestion: "直接投放厨余桶",
      details: "属于易腐有机物，可与其他厨余一起处理。",
      createdAt: ts("2026-01-30T22:00:00.000Z"),
      updatedAt: ts("2026-01-30T22:00:00.000Z")
    },
    {
      id: "gi_18",
      name: "纸箱",
      category: "可回收物",
      suggestion: "压平捆扎后投放",
      details: "尽量保持干燥，减少油污污染回收价值。",
      createdAt: ts("2026-01-30T22:30:00.000Z"),
      updatedAt: ts("2026-01-30T22:30:00.000Z")
    },
    {
      id: "gi_19",
      name: "快递包装纸袋",
      category: "可回收物",
      suggestion: "清空后投放",
      details: "撕掉胶带不强制，但建议减少混杂杂质。",
      createdAt: ts("2026-01-30T23:00:00.000Z"),
      updatedAt: ts("2026-01-30T23:00:00.000Z")
    },
    {
      id: "gi_20",
      name: "纸箱",
      category: "可回收物",
      suggestion: "压平捆扎后投放",
      details: "尽量保持干燥，减少油污污染回收价值。",
      createdAt: ts("2026-01-30T23:30:00.000Z"),
      updatedAt: ts("2026-01-30T23:30:00.000Z")
    },
    {
      id: "gi_21",
      name: "水银体温计",
      category: "有害垃圾",
      suggestion: "密封后投放有害回收点",
      details: "破损时用纸巾包裹并密封，避免汞挥发。",
      createdAt: ts("2026-01-31T00:00:00.000Z"),
      updatedAt: ts("2026-01-31T00:00:00.000Z")
    },
    {
      id: "gi_22",
      name: "一次性口罩",
      category: "其他垃圾",
      suggestion: "密封后投放其他垃圾桶",
      details: "使用后可能有污染，建议折叠后装袋再投放。",
      createdAt: ts("2026-01-31T00:30:00.000Z"),
      updatedAt: ts("2026-01-31T00:30:00.000Z")
    },
    {
      id: "gi_23",
      name: "卫生纸",
      category: "其他垃圾",
      suggestion: "直接投放其他垃圾桶",
      details: "纤维短且易污染，不适合回收。",
      createdAt: ts("2026-01-31T01:00:00.000Z"),
      updatedAt: ts("2026-01-31T01:00:00.000Z")
    },
    {
      id: "gi_24",
      name: "陶瓷碎片",
      category: "其他垃圾",
      suggestion: "包裹防割后投放",
      details: "避免划伤清运人员，可用硬纸包裹并贴提示。",
      createdAt: ts("2026-01-31T01:30:00.000Z"),
      updatedAt: ts("2026-01-31T01:30:00.000Z")
    },
    {
      id: "gi_25",
      name: "一次性餐盒（有油污）",
      category: "其他垃圾",
      suggestion: "沥干残渣后投放",
      details: "油污重的塑料/纸质餐盒回收价值低，按其他垃圾处理。",
      createdAt: ts("2026-01-31T02:00:00.000Z"),
      updatedAt: ts("2026-01-31T02:00:00.000Z")
    },
    {
      id: "gi_26",
      name: "一次性餐盒（有油污）",
      category: "其他垃圾",
      suggestion: "沥干残渣后投放",
      details: "油污重的塑料/纸质餐盒回收价值低，按其他垃圾处理。",
      createdAt: ts("2026-01-31T02:30:00.000Z"),
      updatedAt: ts("2026-01-31T02:30:00.000Z")
    },
    {
      id: "gi_27",
      name: "卫生纸",
      category: "其他垃圾",
      suggestion: "直接投放其他垃圾桶",
      details: "纤维短且易污染，不适合回收。",
      createdAt: ts("2026-01-31T03:00:00.000Z"),
      updatedAt: ts("2026-01-31T03:00:00.000Z")
    },
    {
      id: "gi_28",
      name: "陶瓷碎片",
      category: "其他垃圾",
      suggestion: "包裹防割后投放",
      details: "避免划伤清运人员，可用硬纸包裹并贴提示。",
      createdAt: ts("2026-01-31T03:30:00.000Z"),
      updatedAt: ts("2026-01-31T03:30:00.000Z")
    },
    {
      id: "gi_29",
      name: "陶瓷碎片",
      category: "其他垃圾",
      suggestion: "包裹防割后投放",
      details: "避免划伤清运人员，可用硬纸包裹并贴提示。",
      createdAt: ts("2026-01-31T04:00:00.000Z"),
      updatedAt: ts("2026-01-31T04:00:00.000Z")
    }

  ],

  garbageSearchHistories: [
    {
      id: "gsh_1",
      userId: "u_demo_1",
      keyword: "电池",
      resultName: "废旧电池",
      category: "有害垃圾",
      createdAt: ts("2026-02-13T07:45:00+08:00"),
      updatedAt: ts("2026-02-13T07:45:00+08:00")
    },
    {
      id: "gsh_2",
      userId: "u_demo_1",
      keyword: "纸杯",
      resultName: "一次性纸杯",
      category: "其他垃圾",
      createdAt: ts("2026-02-12T20:16:00+08:00"),
      updatedAt: ts("2026-02-12T20:16:00+08:00")
    },
    {
      id: "gsh_3",
      userId: "u_demo_2",
      keyword: "香蕉皮",
      resultName: "香蕉皮",
      category: "厨余垃圾",
      createdAt: ts("2026-02-11T19:10:00+08:00"),
      updatedAt: ts("2026-02-11T19:10:00+08:00")
    }
  ],

  ecoCheckins: [
    {
      id: "ec_1",
      userId: "u_demo_1",
      date: "2026-02-10",
      action: "绿色通勤",
      points: 10,
      note: "骑行 6.2 公里到学校",
      createdAt: ts("2026-02-10T08:15:00+08:00"),
      updatedAt: ts("2026-02-10T08:15:00+08:00")
    },
    {
      id: "ec_2",
      userId: "u_demo_1",
      date: "2026-02-11",
      action: "垃圾分类打卡",
      points: 6,
      note: "完成晚间家庭垃圾四分类",
      createdAt: ts("2026-02-11T21:12:00+08:00"),
      updatedAt: ts("2026-02-11T21:12:00+08:00")
    },
    {
      id: "ec_3",
      userId: "u_demo_2",
      date: "2026-02-12",
      action: "自带水杯",
      points: 4,
      note: "减少一次性杯具 3 个",
      createdAt: ts("2026-02-12T13:20:00+08:00"),
      updatedAt: ts("2026-02-12T13:20:00+08:00")
    }
  ],

  quizQuestions: [
    {
      id: "qq_1",
      question: "废旧电池属于哪类垃圾？",
      options: ["可回收物", "有害垃圾", "其他垃圾", "厨余垃圾"],
      answer: "有害垃圾",
      explanation: "电池含重金属，需专门回收。",
      createdAt: ts("2026-01-15T10:00:00+08:00"),
      updatedAt: ts("2026-02-01T10:00:00+08:00")
    },
    {
      id: "qq_2",
      question: "一次性纸杯通常属于哪类垃圾？",
      options: ["可回收物", "其他垃圾", "厨余垃圾", "有害垃圾"],
      answer: "其他垃圾",
      explanation: "多数纸杯含覆膜，回收价值低。",
      createdAt: ts("2026-01-15T10:05:00+08:00"),
      updatedAt: ts("2026-02-01T10:05:00+08:00")
    },
    {
      id: "qq_3",
      question: "塑料饮料瓶应投放到哪类垃圾？",
      options: ["可回收物", "有害垃圾", "厨余垃圾", "其他垃圾"],
      answer: "可回收物",
      explanation: "PET 材质回收利用率高。",
      createdAt: ts("2026-01-15T10:10:00+08:00"),
      updatedAt: ts("2026-02-01T10:10:00+08:00")
    }
  ],

  quizAttempts: [
    {
      id: "qa_1",
      userId: "u_demo_1",
      answers: [
        { questionId: "qq_1", answer: "有害垃圾" },
        { questionId: "qq_2", answer: "其他垃圾" },
        { questionId: "qq_3", answer: "可回收物" }
      ],
      totalQuestions: 3,
      correctCount: 3,
      score: 100,
      createdAt: ts("2026-02-12T19:00:00+08:00"),
      updatedAt: ts("2026-02-12T19:00:00+08:00")
    },
    {
      id: "qa_2",
      userId: "u_demo_2",
      answers: [
        { questionId: "qq_1", answer: "可回收物" },
        { questionId: "qq_2", answer: "其他垃圾" },
        { questionId: "qq_3", answer: "可回收物" }
      ],
      totalQuestions: 3,
      correctCount: 2,
      score: 67,
      createdAt: ts("2026-02-12T20:10:00+08:00"),
      updatedAt: ts("2026-02-12T20:10:00+08:00")
    }
  ],

  environmentMetrics: [
    {
      id: "em_1",
      city: "佛山",
      aqi: 62,
      pm25: 28,
      qualityLevel: "良",
      observedAt: ts("2026-02-13T08:00:00+08:00"),
      createdAt: ts("2026-02-13T08:02:00+08:00"),
      updatedAt: ts("2026-02-13T08:02:00+08:00")
    },
    {
      id: "em_2",
      city: "广州",
      aqi: 72,
      pm25: 36,
      qualityLevel: "良",
      observedAt: ts("2026-02-13T08:00:00+08:00"),
      createdAt: ts("2026-02-13T08:03:00+08:00"),
      updatedAt: ts("2026-02-13T08:03:00+08:00")
    },
    {
      id: "em_3",
      city: "深圳",
      aqi: 54,
      pm25: 22,
      qualityLevel: "优",
      observedAt: ts("2026-02-13T08:00:00+08:00"),
      createdAt: ts("2026-02-13T08:04:00+08:00"),
      updatedAt: ts("2026-02-13T08:04:00+08:00")
    },
    {
      id: "em_4",
      city: "珠海",
      aqi: 47,
      pm25: 19,
      qualityLevel: "优",
      observedAt: ts("2026-02-13T08:00:00+08:00"),
      createdAt: ts("2026-02-13T08:05:00+08:00"),
      updatedAt: ts("2026-02-13T08:05:00+08:00")
    }
  ],

  propertyTickets: [
    {
      id: "pt_1",
      userId: "u_demo_1",
      title: "2 栋电梯晚间异响",
      description: "22:00 后运行时有金属摩擦声，持续约 5 秒。",
      category: "维修",
      status: "处理中",
      priority: "中",
      createdAt: ts("2026-02-11T22:30:00+08:00"),
      updatedAt: ts("2026-02-12T09:15:00+08:00")
    },
    {
      id: "pt_2",
      userId: "u_demo_2",
      title: "地下车库 B 区照明损坏",
      description: "B 区第 3 排第 4 盏灯不亮，夜间行车视线差。",
      category: "维修",
      status: "待处理",
      priority: "高",
      createdAt: ts("2026-02-12T20:40:00+08:00"),
      updatedAt: ts("2026-02-12T20:40:00+08:00")
    },
    {
      id: "pt_3",
      userId: "u_demo_1",
      title: "单元门门禁刷卡延迟",
      description: "刷卡后约 2-3 秒才开门，早高峰排队明显。",
      category: "设备",
      status: "已关闭",
      priority: "中",
      createdAt: ts("2026-02-05T08:15:00+08:00"),
      updatedAt: ts("2026-02-09T18:20:00+08:00")
    }
  ],

  communityActivities: [
    {
      id: "ca_1",
      title: "周末义诊",
      location: "社区服务中心一楼大厅",
      startAt: ts("2026-02-15T09:00:00+08:00"),
      capacity: 80,
      status: "已发布",
      createdAt: ts("2026-02-08T10:00:00+08:00"),
      updatedAt: ts("2026-02-12T14:10:00+08:00")
    },
    {
      id: "ca_2",
      title: "亲子垃圾分类课堂",
      location: "社区图书馆多功能室",
      startAt: ts("2026-02-16T15:00:00+08:00"),
      capacity: 40,
      status: "报名中",
      createdAt: ts("2026-02-07T16:00:00+08:00"),
      updatedAt: ts("2026-02-12T09:00:00+08:00")
    },
    {
      id: "ca_3",
      title: "中医健康讲座",
      location: "长者活动中心",
      startAt: ts("2026-02-09T10:00:00+08:00"),
      capacity: 60,
      status: "已结束",
      createdAt: ts("2026-01-28T11:00:00+08:00"),
      updatedAt: ts("2026-02-09T12:30:00+08:00")
    }
  ],

  activityEnrollments: [
    {
      id: "ae_1",
      activityId: "ca_1",
      userId: "u_demo_1",
      status: "已报名",
      enrollmentKey: "ca_1::u_demo_1",
      createdAt: ts("2026-02-12T09:20:00+08:00"),
      updatedAt: ts("2026-02-12T09:20:00+08:00")
    },
    {
      id: "ae_2",
      activityId: "ca_2",
      userId: "u_demo_2",
      status: "已报名",
      enrollmentKey: "ca_2::u_demo_2",
      createdAt: ts("2026-02-12T11:40:00+08:00"),
      updatedAt: ts("2026-02-12T11:40:00+08:00")
    }
  ],

  neighborPosts: [
    {
      id: "np_1",
      userId: "u_demo_1",
      title: "寻物启事：黑色折叠伞",
      content: "今天 18:40 在 2 栋电梯口遗失黑色折叠伞，如捡到请联系我。",
      tags: ["失物招领", "2栋"],
      likes: 6,
      createdAt: ts("2026-02-12T19:05:00+08:00"),
      updatedAt: ts("2026-02-13T07:50:00+08:00")
    },
    {
      id: "np_2",
      userId: "u_demo_2",
      title: "求推荐靠谱家电维修",
      content: "家里洗衣机排水异常，求推荐附近上门维修师傅。",
      tags: ["便民服务"],
      likes: 3,
      createdAt: ts("2026-02-11T20:20:00+08:00"),
      updatedAt: ts("2026-02-12T08:30:00+08:00")
    },
    {
      id: "np_3",
      userId: "u_demo_1",
      title: "晨跑打卡路线分享",
      content: "社区东门到河堤 4 公里路线，早上 6:30 人少空气好。",
      tags: ["运动", "健康"],
      likes: 8,
      createdAt: ts("2026-02-10T07:10:00+08:00"),
      updatedAt: ts("2026-02-12T06:50:00+08:00")
    }
  ],

  postComments: [
    {
      id: "pc_1",
      postId: "np_1",
      userId: "u_demo_2",
      content: "我在物业前台看到一把类似的伞，明天帮你确认。",
      createdAt: ts("2026-02-12T19:30:00+08:00"),
      updatedAt: ts("2026-02-12T19:30:00+08:00")
    },
    {
      id: "pc_2",
      postId: "np_2",
      userId: "u_demo_1",
      content: "我家上周找了李师傅，价格透明，服务不错。",
      createdAt: ts("2026-02-11T21:10:00+08:00"),
      updatedAt: ts("2026-02-11T21:10:00+08:00")
    },
    {
      id: "pc_3",
      postId: "np_3",
      userId: "u_demo_2",
      content: "路线很不错，周末一起跑。",
      createdAt: ts("2026-02-10T08:00:00+08:00"),
      updatedAt: ts("2026-02-10T08:00:00+08:00")
    }
  ],

  parkingSlots: [
    {
      id: "ps_1",
      ownerUserId: "u_demo_1",
      code: "A-108",
      location: "B1 区 A 排",
      pricePerHour: 6,
      status: "可用",
      createdAt: ts("2026-01-20T10:00:00+08:00"),
      updatedAt: ts("2026-02-12T17:00:00+08:00")
    },
    {
      id: "ps_2",
      ownerUserId: "u_demo_2",
      code: "B-212",
      location: "B2 区 C 排",
      pricePerHour: 8,
      status: "维护中",
      createdAt: ts("2026-01-23T11:00:00+08:00"),
      updatedAt: ts("2026-02-11T09:00:00+08:00")
    },
    {
      id: "ps_3",
      ownerUserId: "u_demo_1",
      code: "C-031",
      location: "地面临停区 3 号",
      pricePerHour: 5,
      status: "可用",
      createdAt: ts("2026-01-25T08:30:00+08:00"),
      updatedAt: ts("2026-02-10T13:00:00+08:00")
    }
  ],

  parkingReservations: [
    {
      id: "pr_1",
      slotId: "ps_1",
      userId: "u_demo_2",
      startAt: ts("2026-02-13T09:00:00+08:00"),
      endAt: ts("2026-02-13T11:00:00+08:00"),
      status: "已预约",
      createdAt: ts("2026-02-12T21:10:00+08:00"),
      updatedAt: ts("2026-02-12T21:10:00+08:00")
    },
    {
      id: "pr_2",
      slotId: "ps_3",
      userId: "u_demo_2",
      startAt: ts("2026-02-11T18:00:00+08:00"),
      endAt: ts("2026-02-11T20:00:00+08:00"),
      status: "已完成",
      createdAt: ts("2026-02-11T16:20:00+08:00"),
      updatedAt: ts("2026-02-11T20:05:00+08:00")
    }
  ],

  sharedItems: [
    {
      id: "si_1",
      ownerUserId: "u_demo_1",
      name: "博世电钻",
      category: "工具",
      deposit: 120,
      status: "可借用",
      createdAt: ts("2026-01-18T09:00:00+08:00"),
      updatedAt: ts("2026-02-12T08:00:00+08:00")
    },
    {
      id: "si_2",
      ownerUserId: "u_demo_2",
      name: "婴儿推车",
      category: "母婴",
      deposit: 200,
      status: "借出中",
      createdAt: ts("2026-01-22T10:00:00+08:00"),
      updatedAt: ts("2026-02-12T20:00:00+08:00")
    },
    {
      id: "si_3",
      ownerUserId: "u_demo_1",
      name: "便携投影仪",
      category: "电子",
      deposit: 300,
      status: "维护中",
      createdAt: ts("2026-01-30T14:00:00+08:00"),
      updatedAt: ts("2026-02-10T18:30:00+08:00")
    }
  ],

  itemBorrowings: [
    {
      id: "ib_1",
      itemId: "si_2",
      borrowerUserId: "u_demo_1",
      borrowAt: ts("2026-02-12T15:00:00+08:00"),
      status: "借用中",
      createdAt: ts("2026-02-12T15:00:00+08:00"),
      updatedAt: ts("2026-02-12T15:00:00+08:00")
    },
    {
      id: "ib_2",
      itemId: "si_1",
      borrowerUserId: "u_demo_2",
      borrowAt: ts("2026-02-08T09:30:00+08:00"),
      returnAt: ts("2026-02-09T18:20:00+08:00"),
      status: "已归还",
      createdAt: ts("2026-02-08T09:30:00+08:00"),
      updatedAt: ts("2026-02-09T18:20:00+08:00")
    }
  ],

  medicationReminders: [
    {
      id: "mr_1",
      userId: "u_demo_1",
      medicineName: "维生素D",
      dosage: "1 片",
      remindAt: "08:00",
      frequency: "每日",
      status: "启用",
      createdAt: ts("2026-01-25T09:00:00+08:00"),
      updatedAt: ts("2026-02-10T08:00:00+08:00")
    },
    {
      id: "mr_2",
      userId: "u_demo_2",
      medicineName: "降压药（缬沙坦）",
      dosage: "80mg",
      remindAt: "20:00",
      frequency: "每日",
      status: "启用",
      createdAt: ts("2026-01-27T10:00:00+08:00"),
      updatedAt: ts("2026-02-12T20:00:00+08:00")
    }
  ],

  healthReports: [
    {
      id: "hr_1",
      userId: "u_demo_1",
      reportDate: "2026-02-10",
      heartRate: 74,
      bloodPressure: "118/76",
      bloodOxygen: 98,
      summary: "指标正常，建议保持规律运动。",
      createdAt: ts("2026-02-10T20:00:00+08:00"),
      updatedAt: ts("2026-02-10T20:00:00+08:00")
    },
    {
      id: "hr_2",
      userId: "u_demo_2",
      reportDate: "2026-02-11",
      heartRate: 78,
      bloodPressure: "126/82",
      bloodOxygen: 97,
      summary: "血压轻度偏高，建议减少高盐饮食。",
      createdAt: ts("2026-02-11T21:10:00+08:00"),
      updatedAt: ts("2026-02-11T21:10:00+08:00")
    },
    {
      id: "hr_3",
      userId: "u_demo_1",
      reportDate: "2026-02-12",
      heartRate: 72,
      bloodPressure: "116/74",
      bloodOxygen: 99,
      summary: "状态良好。",
      createdAt: ts("2026-02-12T20:50:00+08:00"),
      updatedAt: ts("2026-02-12T20:50:00+08:00")
    }
  ],

  mealMenus: [
    {
      id: "mm_1",
      title: "长者轻食午餐 A",
      description: "糙米饭 + 清蒸鱼 + 西兰花，低盐高纤。",
      price: 24,
      calories: 520,
      available: true,
      createdAt: ts("2026-01-20T08:00:00+08:00"),
      updatedAt: ts("2026-02-12T07:30:00+08:00")
    },
    {
      id: "mm_2",
      title: "控糖晚餐 B",
      description: "荞麦饭 + 番茄牛腩 + 凉拌木耳。",
      price: 28,
      calories: 560,
      available: true,
      createdAt: ts("2026-01-22T08:00:00+08:00"),
      updatedAt: ts("2026-02-12T07:35:00+08:00")
    },
    {
      id: "mm_3",
      title: "高蛋白午餐 C",
      description: "鸡胸肉 + 玉米 + 时蔬沙拉。",
      price: 30,
      calories: 610,
      available: true,
      createdAt: ts("2026-01-24T08:00:00+08:00"),
      updatedAt: ts("2026-02-12T07:40:00+08:00")
    },
    {
      id: "mm_4",
      title: "低脂素食套餐",
      description: "杂粮饭 + 菌菇豆腐 + 清炒时蔬。",
      price: 22,
      calories: 480,
      available: false,
      createdAt: ts("2026-01-24T08:10:00+08:00"),
      updatedAt: ts("2026-02-11T17:00:00+08:00")
    }
  ],

  mealOrders: [
    {
      id: "mo_1",
      menuId: "mm_1",
      userId: "u_demo_1",
      quantity: 1,
      status: "已下单",
      createdAt: ts("2026-02-13T10:20:00+08:00"),
      updatedAt: ts("2026-02-13T10:20:00+08:00")
    },
    {
      id: "mo_2",
      menuId: "mm_2",
      userId: "u_demo_2",
      quantity: 2,
      status: "已完成",
      createdAt: ts("2026-02-12T11:40:00+08:00"),
      updatedAt: ts("2026-02-12T13:00:00+08:00")
    }
  ],

  healthCourses: [
    {
      id: "hc_1",
      title: "居家防跌倒课程",
      instructor: "林护士",
      startAt: ts("2026-02-20T14:00:00+08:00"),
      durationMinutes: 60,
      capacity: 100,
      createdAt: ts("2026-02-01T10:00:00+08:00"),
      updatedAt: ts("2026-02-11T15:00:00+08:00")
    },
    {
      id: "hc_2",
      title: "慢病饮食管理",
      instructor: "黄营养师",
      startAt: ts("2026-02-22T10:00:00+08:00"),
      durationMinutes: 90,
      capacity: 80,
      createdAt: ts("2026-02-02T10:30:00+08:00"),
      updatedAt: ts("2026-02-11T15:10:00+08:00")
    },
    {
      id: "hc_3",
      title: "急救与心肺复苏实操",
      instructor: "周医生",
      startAt: ts("2026-02-25T15:00:00+08:00"),
      durationMinutes: 120,
      capacity: 60,
      createdAt: ts("2026-02-03T09:20:00+08:00"),
      updatedAt: ts("2026-02-11T15:20:00+08:00")
    }
  ],

  courseEnrollments: [
    {
      id: "ce_1",
      courseId: "hc_1",
      userId: "u_demo_1",
      status: "已报名",
      enrollmentKey: "hc_1::u_demo_1",
      createdAt: ts("2026-02-12T10:00:00+08:00"),
      updatedAt: ts("2026-02-12T10:00:00+08:00")
    },
    {
      id: "ce_2",
      courseId: "hc_2",
      userId: "u_demo_2",
      status: "已报名",
      enrollmentKey: "hc_2::u_demo_2",
      createdAt: ts("2026-02-12T10:20:00+08:00"),
      updatedAt: ts("2026-02-12T10:20:00+08:00")
    }
  ],

  sosContacts: [
    {
      id: "sc_1",
      userId: "u_demo_1",
      name: "刘建国",
      phoneNum: "13700000003",
      relation: "父亲",
      createdAt: ts("2026-01-15T11:00:00+08:00"),
      updatedAt: ts("2026-02-01T11:00:00+08:00")
    },
    {
      id: "sc_2",
      userId: "u_demo_1",
      name: "李红梅",
      phoneNum: "13600000005",
      relation: "母亲",
      createdAt: ts("2026-01-15T11:05:00+08:00"),
      updatedAt: ts("2026-02-01T11:05:00+08:00")
    },
    {
      id: "sc_3",
      userId: "u_demo_2",
      name: "陈志强",
      phoneNum: "13500000006",
      relation: "配偶",
      createdAt: ts("2026-01-16T15:30:00+08:00"),
      updatedAt: ts("2026-02-01T15:30:00+08:00")
    }
  ]
};

