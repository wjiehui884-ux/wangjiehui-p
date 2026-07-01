export const profile = {
  name: '王杰慧',
  title: 'UI/UX Designer',
  roles: ['体验设计师', 'UI 设计师', '交互设计师'],
  phone: '13287676700',
  email: '395659820@qq.com',
  wechat: '-730413761215',
  intro:
    '专注于社交产品、移动端体验与复杂后台系统设计，擅长从用户反馈和业务诉求中拆解问题，并将目标转译为清晰的信息架构、顺畅的交互路径和具有记忆点的视觉体系。',
  education: [
    {
      time: '2024.09 - 至今',
      school: '江南大学 硕士',
      major: '艺术设计专业',
      detail: '主修交互设计、视觉设计专题、商业创新、服务设计与社会创新、系统设计等',
    },
    {
      time: '2020.09 - 2024.06',
      school: '江南大学 本科',
      major: '艺术设计专业',
      detail: '主修跨专业设计、品牌设计、设计心理学、整合创新设计、UI 设计等',
    },
  ],
  experience: [
    {
      time: '2025.10 - 2025.12',
      company: '无锡互旦网络科技有限公司',
      role: '体验设计师',
      detail:
        '参与海外社交类产品设计，独立推进海外用户中心视觉升级、社交互动模块交互优化、东南亚市场文化适配与视觉风格统一。',
    },
    {
      time: '2024.07 - 2024.08',
      company: '北京海络梦想科技有限公司',
      role: '体验设计师',
      detail:
        '参与数据研发与管理后台 B 端项目，强化界面安全性、信息清晰度与任务流操作流畅度，完成函数调度、任务详情与品牌化设计需求。',
    },
  ],
  stats: [
    { value: '21+', label: '核心体验优化需求' },
    { value: '11+', label: '后台品牌化设计需求' },
    { value: '36', label: '作品集完整页面' },
    { value: '3', label: '核心设计策略' },
  ],
};

export const projects = [
  {
    id: 'isle-social-app',
    title: 'ISLE 社交语音房沉浸式体验升级',
    type: 'Social Mobile App',
    year: '2025',
    cover: '/assets/project-directory/01-isle-cover.webp',
    detailCover: '/assets/project-pages/isle/03.webp',
    images: [
      '/assets/project-pages/isle/04.webp',
      '/assets/project-pages/isle/05.webp',
      '/assets/project-pages/isle/06.webp',
      '/assets/project-pages/isle/07.webp',
      '/assets/project-pages/isle/08.webp',
      '/assets/project-pages/isle/09.webp',
      '/assets/project-pages/isle/10.webp',
      '/assets/project-pages/isle/11.webp',
      '/assets/project-pages/isle/12.webp',
      '/assets/project-pages/isle/13.webp',
      '/assets/project-pages/isle/14.webp',
      '/assets/project-pages/isle/15.webp',
      '/assets/project-pages/isle/16.webp',
      '/assets/project-pages/isle/17.webp',
      '/assets/project-pages/isle/18.webp',
      '/assets/project-pages/isle/19.webp',
    ],
    summary:
      '面向东南亚年轻用户的语音社交产品体验升级，围绕语音房、礼物互动、社交内容与会员转化，重构更沉浸、更高效的移动端体验。',
    tags: ['移动端体验', '社交产品', '视觉体系', '互动转化'],
    problem:
      '原有语音房与社交页面在视觉风格、信息层级、互动路径和功能聚合上存在割裂，用户难以快速判断房间类型、互动价值和下一步操作。',
    strategy: [
      '视觉效果优化：统一视觉语言，强化场景氛围与品牌记忆点。',
      '互动路径升级：精简核心流程，降低切换成本，提升内容匹配效率。',
      '整体体验提升：通过即时反馈、情绪化设计和场景化沉浸增强用户价值感知。',
    ],
    outcome: [
      '提升语音房入口识别与页面浏览效率。',
      '增强礼物互动、会员权益和内容推荐的转化表达。',
      '建立更统一的海外社交产品视觉系统。',
    ],
  },
  {
    id: 'data-platform',
    title: '数据研发与管理后台设计',
    type: 'B-end Platform',
    year: '2026',
    cover: '/assets/project-directory/02-data-platform-cover.webp',
    detailCover: '/assets/project-pages/data-platform/20.webp',
    images: [
      '/assets/project-pages/data-platform/21.webp',
      '/assets/project-pages/data-platform/22.webp',
      '/assets/project-pages/data-platform/23.webp',
      '/assets/project-pages/data-platform/24.webp',
      '/assets/project-pages/data-platform/25.webp',
      '/assets/project-pages/data-platform/26.webp',
      '/assets/project-pages/data-platform/27.webp',
      '/assets/project-pages/data-platform/28.webp',
      '/assets/project-pages/data-platform/29.webp',
      '/assets/project-pages/data-platform/30.webp',
      '/assets/project-pages/data-platform/31.webp',
      '/assets/project-pages/data-platform/32.webp',
      '/assets/project-pages/data-platform/33.webp',
      '/assets/project-pages/data-platform/34.webp',
      '/assets/project-pages/data-platform/35.webp',
    ],
    summary:
      '围绕数据研发、任务调度与管理后台场景，优化复杂信息呈现、关键任务操作路径和界面安全感，提升 B 端系统的可读性与使用舒适度。',
    tags: ['B 端后台', '信息架构', '任务流程', '安全感设计'],
    problem:
      '后台系统承载高密度数据和关键任务操作，原页面在字段层级、状态反馈、函数列表与任务详情联动上存在理解成本。',
    strategy: [
      '强化视觉层级：通过分组、留白和重点状态，提升信息获取效率。',
      '简化操作路径：整合任务流与详情区，让关键动作更直达。',
      '降低误操作风险：优化提示、确认和状态反馈，提高系统可信度。',
    ],
    outcome: [
      '关键页面的信息扫描更清晰。',
      '任务流与详情交互更连贯。',
      '沉淀可复用的后台组件和页面布局规则。',
    ],
  },
  {
    id: 'car-rental-merchant',
    title: '租车商家端体验优化项目复盘',
    type: 'Car Rental App',
    year: '2026',
    cover: '/assets/project-directory/03-car-rental-cover.webp',
    images: [
      '/assets/project-pages/car-rental/02-项目概览.webp',
      '/assets/project-pages/car-rental/03-问题分析.webp',
      '/assets/project-pages/car-rental/04-设计方案.webp',
      '/assets/project-pages/car-rental/05-关键页面.webp',
      '/assets/project-pages/car-rental/06-项目总结.webp',
    ],
    summary:
      '围绕租车商家后台的日常经营管理场景，优化车辆管理、价格配置、状态反馈与任务效率，提升商家端运营体验。',
    tags: ['商家后台', '移动端管理', '体验优化', '效率提升'],
    problem:
      '商家端承载车辆、价格、订单与经营信息等高频任务，原有流程存在信息层级分散、操作路径较长和关键状态不够突出的问题。',
    strategy: [
      '梳理商家高频任务，将车辆管理、价格调整与状态处理建立为清晰操作链路。',
      '强化列表、详情与反馈信息层级，降低商家查找和判断成本。',
      '统一移动端视觉表达，让复杂经营任务更轻量、更可控。',
    ],
    outcome: [
      '提升商家端车辆管理与价格配置效率。',
      '降低关键状态遗漏和误操作风险。',
      '沉淀一套适合租车经营场景的移动端管理体验方案。',
    ],
  },
  {
    id: 'aigc-design-exploration',
    title: 'AIGC 助力探索更多设计可能',
    type: 'AI Design Exploration',
    year: '2026',
    cover: '/assets/project-directory/04-aigc-cover.webp',
    detailCover: '/assets/project-pages/aigc/01-项目封面.webp',
    images: [
      '/assets/project-pages/aigc/02-AI生成流程.webp',
      '/assets/project-pages/aigc/03-风格探索.webp',
      '/assets/project-pages/aigc/04-视觉延展.webp',
      '/assets/project-pages/aigc/05-项目复盘.webp',
    ],
    summary:
      '以国际租车项目视觉升级为切入点，探索 AIGC 在情绪化图标、营销插画和设计效率提升中的应用方式。',
    tags: ['AIGC', '视觉探索', 'AI 工作流', '营销活动'],
    problem:
      '传统视觉素材生产在风格探索、情绪表达和版本迭代上成本较高，难以快速覆盖多样化活动与场景需求。',
    strategy: [
      '建立从画面构思、AI 生成到后期修图的协作流程。',
      '通过多种风格方向测试，筛选更贴合业务语境的视觉语言。',
      '将 AIGC 结果转化为可复用的图标、活动视觉和设计资产。',
    ],
    outcome: [
      '缩短设计探索与素材产出时间。',
      '拓展租车项目的视觉表现可能性。',
      '沉淀 AI 辅助设计的实践流程与判断标准。',
    ],
  },
  {
    id: 'vibe-coding-practice',
    title: 'Vibe Coding 探索与实践',
    type: 'AI x Design x Code',
    year: '2025-2026',
    cover: '/assets/project-directory/05-vibe-coding-cover.webp',
    images: [
      '/assets/project-pages/vibe-coding/02-AI工作流.webp',
      '/assets/project-pages/vibe-coding/03-Vibe Coding工作流.png',
      '/assets/project-pages/vibe-coding/04-实践案例.webp',
    ],
    summary:
      '围绕 AI、设计与代码协作方式，探索从需求表达、界面生成到交互验证的 Vibe Coding 工作流。',
    tags: ['Vibe Coding', 'AI 工作流', '设计开发协作', '效率工具'],
    problem:
      '设计与开发之间常存在表达损耗、验证周期长和原型落地慢的问题，需要新的协作方式提升从想法到界面的效率。',
    strategy: [
      '用自然语言表达设计意图，并通过 AI 快速生成可交互界面。',
      '把设计判断前置到生成过程，持续修正视觉、交互和信息结构。',
      '以实践案例验证 Vibe Coding 在作品集与产品原型中的可用性。',
    ],
    outcome: [
      '形成一套设计师可使用的 AI 编程协作流程。',
      '提升页面原型搭建与交互验证速度。',
      '拓展设计师在 AI 时代的表达边界和交付方式。',
    ],
  },
];

export const strengths = [
  {
    title: '具备真实业务项目经验',
    text: '参与多条产品业务链路设计，覆盖 C 端用户体验与 B 端运营系统，在真实商业约束下完成设计落地与优化。',
  },
  {
    title: 'AIGC 生图与视觉表达能力',
    text: '能够基于需求进行风格拆解与提示词构建，实现从概念到视觉的快速生成与迭代，提高设计验证效率。',
  },
  {
    title: 'Vibe Coding 原型能力',
    text: '具备基础前端实现与交互原型能力，可独立完成可运行的交互 Demo，提升设计表达与沟通效率。',
  },
];
