import { cdnAsset } from '../utils/cdnAccel';

export interface CertificateItem {
  id: string;
  title: string;
  event: string;
  level: string;
  year: string;
  image: string;
  highlight?: boolean;
}

export interface CertificateCategory {
  id: string;
  label: string;
  shortLabel: string;
  summary: string;
  items: CertificateItem[];
}

export const PROFILE = {
  name: '李冠泽',
  role: '机械结构设计岗',
  email: '19925673912@163.com',
  phone: '19925673912',
  english: 'CET-6',
  school: '广东工业大学',
  college: '自动化学院 · 机器人工程',
  period: '2023.09 - 2027.06',
  educations: [
    {
      school: '华南理工大学',
      college: '机械与汽车工程学院',
      major: '低空技术与工程',
      badge: '985硕士 · 推免学硕',
      period: '2027.09-2030.06',
      primary: true,
    },
    {
      school: '广东工业大学',
      college: '自动化学院',
      major: '机器人工程',
      badge: '本科',
      period: '2023.09-2027.06',
      primary: false,
    },
  ],
  programNote: '本科 2+2 培养学制 · 多专业融合 · 竞赛+项目双轮驱动',
  gpa: '4.1 / 5.0',
  nationalAwardsCount: '8 项',
  avatar: cdnAsset('./assets/images/avatar.jpg'),
  courses: [
    { name: '材料力学', score: 99 },
    { name: '画法几何与机械制图', score: 98 },
    { name: '机械设计', score: 98 },
    { name: '电工与电子技术(1)(2)', score: 98 },
    { name: '机械原理', score: 93 },
    { name: '工程材料', score: 93 },
  ],
  summaryParagraphs: [
    {
      lead: '拥有两届 ROBOCON 竞赛经历。',
      detail: '2025赛季作为机械组主力荣获南部赛区亚军及最佳设计奖，次年作为战队项目管理全栈自研RV关节模组。',
    },
    {
      lead: '本科期间共获八项国家级竞赛荣誉，',
      detail: '深耕机械结构与机器人硬件，具备从产品需求拆解到结构落地的全流程设计能力，跨学科工程整合能力突出，对工科有着强烈的探索欲。',
    },
  ],
  skillGroups: [
    { label: '机械结构设计', parts: ['SolidWorks、', 'Creo、', 'ANSYS、', 'Motor-CAD、', 'KISSsoft'] },
    { label: '机械制造工艺', parts: ['熟悉CNC 加工、', '3D 打印、', '线切割等工艺，', '了解冲压、', '注塑、', '压铸、', '钣金等工艺'] },
    { label: '交叉复合能力', parts: ['熟悉功率电机驱动元件，', 'PCB Layout，', '基本嵌入式软硬件调试，', 'AI辅助开发'] },
  ],
};

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  {
    id: 'rc-2025',
    label: '2025 ROBOCON「飞身上篮」',
    shortLabel: '2025 ROBOCON',
    summary: '3 项国家级奖项（竞技赛一等 · 投篮赛一等 · 运球赛二等）',
    items: [
      {
        id: 'rc24-main',
        title: '第二十四届 ROBOCON“飞身上篮”竞技赛',
        event: '全国大学生机器人大赛',
        level: '国家级 一等奖',
        year: '2025.08',
        image: './assets/certs/cert-rc24-main-1st.jpg',
        highlight: true,
      },
      {
        id: 'rc24-shoot',
        title: '第二十四届 ROBOCON“飞身上篮”投篮赛',
        event: '全国大学生机器人大赛',
        level: '国家级 一等奖',
        year: '2025.08',
        image: './assets/certs/cert-rc24-shoot-1st.jpg',
        highlight: true,
      },
      {
        id: 'rc24-dribble',
        title: '第二十四届 ROBOCON“飞身上篮”运球赛',
        event: '全国大学生机器人大赛',
        level: '国家级 二等奖',
        year: '2025.08',
        image: './assets/certs/cert-rc24-dribble-2nd.jpg',
      },
    ],
  },
  {
    id: 'rc-2026',
    label: '2026 ROBOCON「武林探秘」',
    shortLabel: '2026 ROBOCON',
    summary: '3 项国家级奖项（竞技赛二等 · 九宫藏宝二等 · 崇武探幽三等）',
    items: [
      {
        id: 'rc25-main',
        title: '第二十五届 ROBOCON“武林探秘”竞技赛',
        event: '全国大学生机器人大赛',
        level: '国家级 二等奖',
        year: '2026.07',
        image: './assets/certs/cert-rc25-main-2nd.jpg',
        highlight: true,
      },
      {
        id: 'rc25-skill',
        title: '第二十五届 ROBOCON“武林探秘”九宫藏宝技能赛',
        event: '全国大学生机器人大赛',
        level: '国家级 二等奖',
        year: '2026.07',
        image: './assets/certs/cert-rc25-skill-2nd.jpg',
        highlight: true,
      },
      {
        id: 'rc25-explore',
        title: '第二十五届 ROBOCON“武林探秘”崇武探幽',
        event: '全国大学生机器人大赛',
        level: '国家级 三等奖',
        year: '2026.07',
        image: './assets/certs/cert-rc25-explore-3rd.jpg',
      },
    ],
  },
  {
    id: 'cad-2024',
    label: '“高教杯”全国先进成图大赛',
    shortLabel: '高教杯成图',
    summary: '2 项国家级奖项（团体赛道一等 · 成图赛道二等）',
    items: [
      {
        id: 'cad17-team',
        title: '第十七届“高教杯”先进成图技术大赛 · 团体赛道',
        event: '全国大学生先进成图技术与产品信息建模创新大赛',
        level: '国家级 一等奖',
        year: '2024.07',
        image: './assets/certs/cert-cad17-team-1st.jpg',
        highlight: true,
      },
      {
        id: 'cad17-ind',
        title: '第十七届“高教杯”先进成图技术大赛 · 成图赛道',
        event: '全国大学生先进成图技术与产品信息建模创新大赛',
        level: '国家级 二等奖',
        year: '2024.07',
        image: './assets/certs/cert-cad17-ind-2nd.jpg',
      },
    ],
  },
];

export const SEASONS = [
  {
    id: '2025',
    yearLabel: '2024.07 - 2025.08',
    role: '机械主力队员',
    title: '2025 ROBOCON 「飞身上篮」',
    image: cdnAsset('./assets/images/rc-2025.jpg'),
    description:
      '负责 R1 发射机构和整车集成，完成运球、投篮与移动机构的联调。为 R1 和 R2 设计高速舵轮，并用 ANSYS 优化 R2 轮毂。',
    achievements: [
      '全国一等奖',
      '最佳设计奖',
      '南部赛区亚军',
      '大疆教育基金赛事精英奖',
      '投篮赛一等奖',
      '运(传)球赛二等奖',
    ],
    actions: [
      { label: '查看 R1 整车与发射', target: 'r1-robot' as const },
      { label: '查看 R1/R2 轻量化舵轮', target: 'swerve' as const },
    ],
  },
  {
    id: '2026',
    yearLabel: '2025.09 - 2026.07',
    role: '广工二队项目负责人',
    title: '2026 ROBOCON 「武林探秘」',
    image: cdnAsset('./assets/images/rc-2026.jpg'),
    description:
      '负责广工二队的项目管理、新队员选拔与培训。独立研发外转子串联式 FA 型 RV 关节模组，完成机械设计、驱动硬件、控制软件和台架测试。',
    achievements: [
      '全国二等奖',
      '“九宫藏宝”技能赛二等奖',
      '“崇武探幽”三等奖',
      '额定输出 12 N·m / 机械效率 78%',
    ],
    actions: [{ label: '查看 RV 关节模组全栈', target: 'rv-joint' as const }],
  },
];

export const RV_SUBSYSTEMS = [
  {
    id: 'rv-reducer',
    index: '01',
    tag: '精密传动结构',
    title: '精密中空 RV 减速器自主研发',
    subtitle: 'MATLAB 摆线齿廓等距修形 · 1:31 中空结构 · CNC 加工与台架验证',
    metrics: [
      { label: '传动减速比', value: '1:31' },
      { label: '整套 CNC 打样成本', value: '约 500 元' },
      { label: '重复定位精度', value: '≤ 40 弧分' },
      { label: '机械效率', value: '78%' },
    ],
    points: [
      '基于 MATLAB 建立摆线针轮啮合数学模型，采用等距修形方法精准优化摆线轮齿廓，兼顾啮合刚度与顺畅反驱。',
      '完整开展行星齿轮传动设计、关键零件接触强度校核及精密轴孔配合公差设计，实现小尺寸中空走线结构。',
      '全部零部件采用 CNC 加工制作，通过结构工艺优化与特价供应链控本，整体打样成本控制在 500 元左右。',
      '自主设计专用装配治具与固定测试台架，完成样机装配、反驱顺畅度验证及 12 N·m 额定负载测试。',
    ],
  },
  {
    id: 'frameless-motor',
    index: '02',
    tag: '电磁仿真优化',
    title: '无框力矩电机设计与电磁优化',
    subtitle: '基于 6010 外转子定子 · Motor-CAD 24 槽 28 极电磁建模 · 手工绕制与性能实测',
    metrics: [
      { label: '电磁极槽比', value: '24 槽 28 极' },
      { label: '优化后效率', value: '80%' },
      { label: '绕组配置', value: '并联支路数 ×2' },
      { label: '电磁特性', value: '低齿槽转矩' },
    ],
    points: [
      '基于 6010 外转子电机定子，采用 Motor-CAD 建立 24 槽 28 极电磁模型，开展精细化磁场与热电磁分析。',
      '系统开展绕组排布、并联支路及匝数匹配优化，深入分析 T-N 扭矩-转速特性曲线与高效率工作区间。',
      '独立完成定子手工绕制与电机电性能实测调试，最终将电机效率提升至 80%。',
    ],
    mediaType: 'motor' as const,
  },
  {
    id: 'power-pcb',
    mediaType: 'pcb' as const,
    index: '03',
    tag: '高集成硬件 PCB',
    title: '40 A 无刷电机驱动器',
    subtitle: '独立完成原理图、PCB Layout、样板焊接及整机联调的紧凑嵌入式驱动板',
    metrics: [
      { label: '峰值相电流', value: '40 A' },
      { label: '通信接口', value: 'CAN / USB' },
      { label: '位置检测', value: '板载磁编码器' },
      { label: '研发模式', value: '全流程独立' },
    ],
    points: [
      '根据关节后盖空间设计环形驱动板，中央留孔供走线使用，峰值相电流为 40 A。',
      '完整涵盖三相逆变桥、高精度电流采样、制动电路、Buck 降压电源、磁编码器及 CAN/USB 通信模块。',
      '独立完成功率器件选型、大电流 PCB 布局与散热设计、样板焊接及整机联调。',
    ],
  },
  {
    id: 'foc-host',
    index: '04',
    tag: 'FOC 固件与上位机',
    title: '电机调试平台与参数辨识工具链',
    subtitle: '自主开发 SVPWM-FOC 底层固件 · 借助 AI 工具构建闭环调试与波形分析上位机',
    metrics: [
      { label: '底层控制', value: 'SVPWM-FOC' },
      { label: '自动标定', value: '磁编码器校准' },
      { label: '在线调参', value: 'PID 整定 / 诊断' },
      { label: '波形监测', value: '多通道高速采集' },
    ],
    points: [
      '自主开发 SVPWM-FOC 底层矢量控制固件，实现稳定可靠的电流/速度/位置三环闭环控制。',
      '借助 AI 工具与工作流完成关节电机专用调试上位机开发，实现磁编码器校准、PID 在线整定、多通道高速波形采集、故障诊断及动态响应分析。',
      '在 6 kg 负载下，结合输出角和 q 轴电流回读，检查位置环水平定位过程。',
    ],
  },
];

