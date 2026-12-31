import './mobile.css';
import { Bench, Film } from '../components/Film';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Cog,
  Copy,
  Disc,
  Mail,
  Phone,
  Wrench,
  ZoomIn,
} from 'lucide-react';
import { Navbar, type ProductTabId } from '../components/Navbar';
import { AwardsCarousel } from '../components/AwardsCarousel';
import { ModelViewerFrame } from '../components/ModelViewerFrame';
import { LightboxModal } from '../components/LightboxModal';
import { PROFILE, RV_SUBSYSTEMS, SEASONS } from '../data/portfolioData';

const PRODUCT_TABS: {
  id: ProductTabId;
  title: string;
  icon: typeof Wrench;
}[] = [
  {
    id: 'r1-robot',
    title: 'R1 竞技机器人',
    icon: Wrench,
  },
  {
    id: 'swerve',
    title: 'R1 / R2 舵轮',
    icon: Disc,
  },
  {
    id: 'rv-joint',
    title: 'RV 关节模组',
    icon: Cog,
  },
];

const products = {
  'r1-robot': {
    tag: '2025 ROBOCON  /  飞身上篮',
    title: '发射机构与整车集成',
    metrics: [
      ['+95', '%', '转矩裕量提升'],
      ['+40', '%', '有效射程提升'],
      ['90', '%', '投篮命中率'],
      ['0', '次', '赛场故障'],
    ],
  },
  swerve: {
    tag: '2025 ROBOCON  /  移动底盘',
    title: '高速舵轮与轮毂轻量化',
    metrics: [
      ['8', 'm/s', '底盘最高速度'],
      ['3.5', 'N·m', '单轮最大力矩'],
      ['30', '%', '轮毂减重'],
      ['1.4', 'kg', '单套舵轮质量'],
    ],
  },
  'rv-joint': {
    tag: '2026 ROBOCON  /  武林探秘',
    title: 'FA 型中空 RV 关节模组',
    metrics: [
      ['12', 'N·m', '额定输出扭矩'],
      ['≤40', '弧分', '重复定位精度'],
      ['78', '%', '机械效率'],
      ['1:31', '', '减速比'],
    ],
  },
};

function ProductHeader({ id }: { id: ProductTabId }) {
  const product = products[id];
  return (
    <div className="spec-strip">
      <div>
        <p>{product.tag}</p>
        <h3>{product.title}</h3>
      </div>
      <dl>
        {product.metrics.map(([value, unit, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {value}
              <small>{unit}</small>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function MobileApp() {
  const [activeProduct, setActiveProduct] = useState<ProductTabId>('r1-robot');
  const [activeSubsystemId, setActiveSubsystemId] = useState(RV_SUBSYSTEMS[0].id);
  const [profileExpanded, setProfileExpanded] = useState(false);
  const [lightbox, setLightbox] = useState<{
    image: string;
    title: string;
    subtitle?: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const activeSubsystem =
    RV_SUBSYSTEMS.find((s) => s.id === activeSubsystemId) ?? RV_SUBSYSTEMS[0];

  const firstSummary = PROFILE.summaryParagraphs[0];
  const restSummaries = PROFILE.summaryParagraphs.slice(1);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // ignore
    }
  };

  const openProduct = (id: ProductTabId) => {
    setActiveProduct(id);
    const el = document.getElementById('product-stage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mobile-shell min-h-screen w-full overflow-x-clip bg-white text-[#14171F]">
      <Navbar activeProduct={activeProduct} onSelectProduct={setActiveProduct} />

      {/* ============================================================
          MOBILE SECTION 1: COMPACT COLLAPSIBLE HERO PROFILE
         ============================================================ */}
      <section
        id="profile"
        className="hero-mist-gradient border-b border-black/[0.06] scroll-mt-14"
      >
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="mobile-emblem-medallion" aria-hidden="true">
            <img src="./assets/images/bg-mark-v2.svg" alt="" className="mobile-mark-emblem" />
          </div>
          <div className="relative z-10 min-w-0 profile-intro">
            {/* Always visible: Portrait + Name */}
            <div className="identity mobile-identity-v2 flex items-center gap-3.5">
              <div className="portrait shrink-0 overflow-hidden bg-[#ECEEF2] ring-1 ring-black/10">
                <img
                  fetchPriority="high"
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-[#0066CC]/10 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-[#0066CC]">
                  求职意向 · {PROFILE.role}
                </span>
                <h1 className="mt-1 text-4xl font-semibold tracking-[-0.03em] text-[#14171F]">
                  {PROFILE.name}
                </h1>
              </div>
            </div>

            {/* Always visible: Coordinated Dual-Education Card */}
            <div className="mobile-edu-card" aria-label="教育背景">
              {PROFILE.educations.map((edu) => (
                <div
                  key={edu.school}
                  className={`mobile-edu-item ${edu.primary ? 'is-primary' : 'is-secondary'}`}
                >
                  <span className="mobile-edu-node" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="mobile-edu-top">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <strong className="mobile-edu-school">{edu.school}</strong>
                        <span className="mobile-edu-badge">{edu.badge}</span>
                      </div>
                      <span className="mobile-edu-period font-mono-tech">{edu.period}</span>
                    </div>
                    <div className="mobile-edu-sub">
                      {edu.college} · {edu.major}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Always visible: First summary paragraph (ROBOCON + RV joint) */}
            <div className="mt-3 w-full text-[#3A404C] resume-justify">
              <p>
                <strong>{firstSummary.lead}</strong>
                {firstSummary.detail}
              </p>
            </div>

            {/* Always visible: Compact 3-metric strip (smaller value typography) */}
            <dl className="mobile-credentials">
              <div>
                <dd>{PROFILE.gpa.split(' ')[0]}</dd>
                <dt>本科 GPA / 5.0</dt>
              </div>
              <div>
                <dd>{PROFILE.nationalAwardsCount}</dd>
                <dt>国家级竞赛</dt>
              </div>
              <div>
                <dd>{PROFILE.english}</dd>
                <dt>英语六级</dt>
              </div>
            </dl>

            {/* Collapsible remaining profile details */}
            <AnimatePresence initial={false}>
              {profileExpanded && (
                <motion.div
                  key="mobile-profile-more"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-3.5 space-y-3.5">
                    <div className="w-full space-y-2.5 text-[#3A404C] resume-justify">
                      {restSummaries.map((para, i) => (
                        <p key={i}>
                          <strong>{para.lead}</strong>
                          {para.detail}
                        </p>
                      ))}
                    </div>

                    <p className="availability !my-3">
                      <CalendarCheck size={17} aria-hidden="true" />
                      <span>可立即到岗，连续稳定实习 6 个月以上。</span>
                    </p>

                    <div className="contacts flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.phone, 'phone')}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#161920] px-4 py-2.5 text-xs font-medium text-white transition cursor-pointer"
                      >
                        {copiedField === 'phone' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Phone className="h-3.5 w-3.5" />
                        )}
                        <span className="font-mono-tech">{PROFILE.phone}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.email, 'email')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2.5 text-xs font-medium text-[#14171F] transition cursor-pointer"
                      >
                        {copiedField === 'email' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Mail className="h-3.5 w-3.5 text-[#0066CC]" />
                        )}
                        <span className="font-mono-tech">{PROFILE.email}</span>
                      </button>
                    </div>

                    <div className="profile-details">
                      <div className="profile-glass">
                        <div className="skills">
                          <h2>工程技术栈</h2>
                          <dl>
                            {PROFILE.skillGroups.map(({ label, parts }) => (
                              <div key={label}>
                                <dt>{label}</dt>
                                <dd>{parts.join('')}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                        <div className="courses">
                          <h2>核心主修课程成绩</h2>
                          <dl>
                            {PROFILE.courses.map(({ name, score }) => (
                              <div key={name}>
                                <dt>{name}</dt>
                                <dd>{score}</dd>
                              </div>
                            ))}
                          </dl>
                          <p>{PROFILE.programNote}</p>
                        </div>
                      </div>
                    </div>

                    <AwardsCarousel
                      onPreview={(cert) =>
                        setLightbox({
                          image: cert.image,
                          title: cert.title,
                          subtitle: `${cert.event} · ${cert.level} · ${cert.year}`,
                        })
                      }
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Expand / Collapse toggle button */}
            <button
              type="button"
              aria-expanded={profileExpanded}
              onClick={() => setProfileExpanded((v) => !v)}
              className="mobile-expand-btn"
            >
              <span>{profileExpanded ? '收起个人详情' : '展开全部'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  profileExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
          MOBILE SECTION 2: ROBOCON SEASONS (FULL-WIDTH LOGOS + HORIZONTAL CARDS)
         ============================================================ */}
      <section
        id="seasons"
        className="scroll-mt-14 border-b border-black/[0.06] bg-white"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-3.5 flex flex-col gap-3">
            <div>
              <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0066CC]">
                ROBOCON ENGINEERING EXPERIENCE
              </div>
              <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-[#14171F]">
                ROBOCON 赛季历程
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C6370]">
                广东工业大学 · 粤港机器人学院 RC 战队核心成员，历经两届全国大学生机器人大赛，从核心机构主力成长为二队项目管理与通用关节全栈负责人。
              </p>
            </div>

            {/* Full-width centered ROBOCON & GDUT RC Logos */}
            <div className="mobile-rc-logos">
              <div className="logo-cell">
                <img
                  src="./assets/images/rc-badge.png"
                  alt="ROBOCON 全国大学生机器人大赛标志"
                  className="h-12 w-auto scale-[1.45] object-contain"
                />
              </div>
              <div className="logo-divider" />
              <div className="logo-cell">
                <img
                  src="./assets/images/gdut-rc-logo.png"
                  alt="粤港机器人学院与广工RC战队队徽"
                  className="h-12 w-auto shrink-0 object-contain"
                />
                <span className="text-[13px] font-semibold text-[#14171F] whitespace-nowrap">
                  粤港机器人学院
                </span>
              </div>
            </div>
          </div>

          {/* 2 Compact Horizontal Season Cards */}
          <div className="flex flex-col gap-3.5">
            {SEASONS.map((season) => (
              <div key={season.id} className="mobile-season-card">
                <div className="mobile-season-top">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        image: season.image,
                        title: season.title,
                        subtitle: `${season.role} · ${season.yearLabel}`,
                      })
                    }
                    className="mobile-season-thumb"
                    aria-label={`放大查看 ${season.title}`}
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      src={season.image}
                      alt={season.title}
                    />
                    <span className="absolute right-1.5 bottom-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="mobile-season-body min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#0066CC] px-2 py-0.5 text-[10px] font-semibold text-white">
                        {season.role}
                      </span>
                      <span className="font-mono-tech text-[10px] text-white/70">
                        {season.yearLabel}
                      </span>
                    </div>
                    <h3>{season.title.replace(' 「', '「')}</h3>
                    <p>{season.description}</p>
                  </div>
                </div>

                <div className="mobile-season-tags">
                  {season.achievements.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="mobile-season-actions">
                  {season.actions.map((act) => (
                    <button
                      key={act.target}
                      type="button"
                      onClick={() => openProduct(act.target)}
                    >
                      <span>{act.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          MOBILE SECTION 3: PRODUCT SHOWCASE STAGE
         ============================================================ */}
      <section
        id="product-stage"
        className="stage-silver-surface scroll-mt-14 py-7"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="lineup">
            <h2>自研硬件</h2>
            <div role="group" aria-label="选择产品">
              {PRODUCT_TABS.map(({ id, title, icon: Icon }) => (
                <button
                  key={id}
                  aria-pressed={activeProduct === id}
                  onClick={() => setActiveProduct(id)}
                >
                  <Icon size={17} />
                  {title}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <AnimatePresence mode="wait">
              {activeProduct === 'r1-robot' && (
                <motion.div
                  key="r1-robot"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-4"
                >
                  <ProductHeader id="r1-robot" />
                  <ModelViewerFrame
                    models={[
                      {
                        id: 'r1-robot',
                        label: 'R1 竞技篮球机器人（第五版整车总装）',
                        sublabel: '发射机构 · 双 6374 电机并联驱动 · 带轮配合',
                        src: './assets/models/R1-Drive.html',
                        supportsExplosion: true,
                        supportsZoom: true,
                      },
                    ]}
                  />

                  <div className="grid grid-cols-1 gap-4">
                    <div className="precision-card rounded-2xl p-5">
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                        01 / 驱动与锁止机构创新
                      </div>
                      <h4 className="mt-1.5 text-lg font-semibold text-[#14171F]">
                        双 6374 电机对轴直驱与双边 CNC 带轮锁止
                      </h4>
                      <p className="mt-2 text-sm leading-7 text-[#5C6370]">
                        自研双 6374 电机对轴直驱同步带发射方案，创新性设计双边 CNC 带轮锁止机构实现可靠对轴连接。在有限的机构尺寸与加速行程内，将瞬时驱动力和转矩裕量提升 95%，有效射程提升 40%。
                      </p>
                    </div>
                    <div className="precision-card rounded-2xl p-5">
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                        02 / 精度控制与整机总装
                      </div>
                      <h4 className="mt-1.5 text-lg font-semibold text-[#14171F]">
                        极简快维架构与整机加工装配落地
                      </h4>
                      <p className="mt-2 text-sm leading-7 text-[#5C6370]">
                        采用电机直驱方案，维护方便、重复发射精度极高，射球命中率梯度提升至 90%，整个赛事期间发射机构零故障运行；独立完成从结构设计、CNC 加工跟进到第五版整机装配集成的全流程工作。
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeProduct === 'swerve' && (
                <motion.div
                  key="swerve"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-4"
                >
                  <ProductHeader id="swerve" />
                  <ModelViewerFrame
                    models={[
                      {
                        id: 'r2-steering',
                        label: 'R2 轻量化舵轮（去底罩）',
                        src: './assets/models/R2-Steering.html',
                        supportsExplosion: true,
                        supportsZoom: true,
                      },
                      {
                        id: 'r1-steering',
                        label: 'R1 舵轮模组',
                        src: './assets/models/R1-Steering.html',
                        supportsExplosion: true,
                        supportsZoom: true,
                      },
                    ]}
                  />

                  <div className="grid grid-cols-1 gap-4">
                    <div className="precision-card rounded-2xl p-5">
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                        01 / 传动选型与精密制造工艺
                      </div>
                      <h4 className="mt-1.5 text-lg font-semibold text-[#14171F]">
                        45# 钢热处理行星箱 + 6061 铝合金防尘防水集成
                      </h4>
                      <p className="mt-2 text-sm leading-7 text-[#5C6370]">
                        R2 轮向驱动采用 MAD4219 电机搭配自研行星减速箱，航向驱动采用 M2006 电机；减速箱核心构件采用 45# 钢经线切割与热处理工艺保障承载强度，主体采用 6061 铝合金 CNC 成型，模组化集成保障防尘防水性能。
                      </p>
                    </div>
                    <div className="precision-card rounded-2xl p-5">
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                        02 / ANSYS 拓扑优化轻量化
                      </div>
                      <h4 className="mt-1.5 text-lg font-semibold text-[#14171F]">
                        载荷路径驱动重构，三套舵轮仅占整车 16.15%
                      </h4>
                      <p className="mt-2 text-sm leading-7 text-[#5C6370]">
                        基于 ANSYS 对轮毂及核心承载部件开展静力学分析与拓扑优化，结合载荷传递路径、应力集中区域及加工制造约束进行多轮仿真迭代，在满足设计强度前提下实现轮毂单件减重约 30%，单套舵轮控制在 1.4 kg。
                      </p>
                    </div>
                  </div>

                  <div className="precision-card rounded-3xl p-5">
                    <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                          ANSYS SIMULATION RESULTS
                        </div>
                        <h4 className="mt-1 text-xl font-semibold text-[#14171F]">
                          轮毂轻量化与强度验证
                        </h4>
                      </div>
                      <span className="text-xs text-[#5C6370]">点击云图放大查看</span>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            image: './assets/images/fea-topo.png',
                            title: 'R2 轮毂轻量化 · 应力应变分析与拓扑优化',
                            subtitle: '结合加工约束多轮重构迭代，轮毂单件减重约 30%',
                          })
                        }
                        className="group overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F5F6F9] text-left transition cursor-pointer"
                      >
                        <div className="relative w-full overflow-hidden bg-white">
                          <img
                            loading="lazy"
                            src="./assets/images/fea-topo.jpg"
                            alt="ANSYS 应力应变分析与拓扑优化"
                            className="block w-full h-auto"
                          />
                        </div>
                        <div className="px-4 py-3">
                          <div className="text-sm font-semibold text-[#14171F]">
                            01　应力应变分析与拓扑优化 ↗
                          </div>
                          <div className="text-xs text-[#5C6370]">
                            多轮仿真迭代减重约 30%，整套舵轮仅 1.4 kg
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            image: './assets/images/fea-static.png',
                            title: 'R2 舵轮核心承载部件 · ANSYS 静力学校核',
                            subtitle: '载荷传递路径验证与关键受力区域强度校核',
                          })
                        }
                        className="group overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F5F6F9] text-left transition cursor-pointer"
                      >
                        <div className="relative w-full overflow-hidden bg-white">
                          <img
                            loading="lazy"
                            src="./assets/images/fea-static.jpg"
                            alt="ANSYS 静力学校核"
                            className="block w-full h-auto"
                          />
                        </div>
                        <div className="px-4 py-3">
                          <div className="text-sm font-semibold text-[#14171F]">
                            02　静力学校核分析 ↗
                          </div>
                          <div className="text-xs text-[#5C6370]">
                            核心承载结构件强度与变形安全校核
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeProduct === 'rv-joint' && (
                <motion.div
                  key="rv-joint"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-4"
                >
                  <ProductHeader id="rv-joint" />
                  <div className="rv-stage">
                    <div>
                      <ModelViewerFrame
                        models={[
                          {
                            id: 'rv6010-v2',
                            label: 'RV6010-v2 关节模组总装',
                            sublabel: '外转子无框电机 · 1:31 精密中空 RV · 40A 驱动板',
                            src: './assets/models/RV6010-v2.html',
                            supportsExplosion: true,
                            supportsZoom: true,
                          },
                        ]}
                        heightClass="rv-canvas"
                      />
                    </div>
                    <div className="prototype-panel precision-card">
                      <h4>
                        实物样机<span>RV6010</span>
                      </h4>
                      <Film name="prototype" title="关节模组实物样机" preview={setLightbox} />
                      <p>从驱动板到输出法兰，查看无框电机、减速器与控制硬件的装配布局。</p>
                    </div>
                  </div>
                  <Bench preview={setLightbox} />

                  <div className="precision-card rounded-3xl p-5">
                    <div className="mb-4">
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0066CC]">
                        FULL-STACK ARCHITECTURE
                      </div>
                      <h4 className="mt-1 text-2xl font-semibold tracking-tight text-[#14171F]">
                        关节模组设计细节
                      </h4>
                    </div>

                    <div className="segmented-dock rounded-2xl p-1.5">
                      <div className="grid grid-cols-2 gap-1.5">
                        {RV_SUBSYSTEMS.map((sub) => {
                          const active = sub.id === activeSubsystem.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => setActiveSubsystemId(sub.id)}
                              className={`group rounded-xl p-3 text-left transition cursor-pointer ${
                                active
                                  ? 'bg-[#161920] text-white shadow-sm'
                                  : 'bg-white text-[#14171F]'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span
                                  className={`font-mono-tech text-[11px] font-semibold ${
                                    active ? 'text-[#4DA3FF]' : 'text-[#0066CC]'
                                  }`}
                                >
                                  {sub.index} · {sub.tag}
                                </span>
                              </div>
                              <div className="mt-1 text-sm font-semibold">{sub.title}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSubsystem.id}
                        data-module={activeSubsystem.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="mt-4 rounded-2xl border border-black/[0.06] bg-[#F5F6F9] p-4"
                      >
                        <div className="grid grid-cols-1 gap-4">
                          <div>
                            <h5 className="text-lg font-semibold text-[#14171F]">
                              {activeSubsystem.title}
                            </h5>
                            <p className="mt-1 text-xs text-[#5C6370]">
                              {activeSubsystem.subtitle}
                            </p>

                            <div className="module-data">
                              {activeSubsystem.metrics.map((m) => (
                                <div
                                  key={m.label}
                                  className="rounded-xl border border-black/[0.06] bg-white px-3 py-2.5"
                                >
                                  <div className="font-mono-tech text-sm font-semibold text-[#14171F]">
                                    {m.value}
                                  </div>
                                  <div className="mt-0.5 text-[11px] text-[#5C6370]">
                                    {m.label}
                                  </div>
                                </div>
                              ))}
                            </div>

                            <ul className="mt-4 space-y-2">
                              {activeSubsystem.points.map((pt, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-sm leading-7 text-[#3A404C]"
                                >
                                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066CC]" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                            {activeSubsystem.id === 'foc-host' && (
                              <a
                                className="mt-3 inline-block text-sm font-semibold text-blue-700"
                                href="#bench"
                              >
                                查看位置环实测与上位机回读 ↑
                              </a>
                            )}
                          </div>

                          {activeSubsystem.mediaType && (
                            <div className="min-w-0 overflow-hidden rounded-2xl border border-black/10 bg-white">
                              {activeSubsystem.mediaType === 'pcb' ? (
                                <div className="pcb-gallery grid grid-cols-2 gap-2 p-2">
                                  {[
                                    ['pcb-eda-front.png', 'EDA 正面设计图'],
                                    ['pcb-eda-back.png', 'EDA 背面设计图'],
                                    ['pcb-front.jpg', 'PCB 正面实物'],
                                    ['pcb-back.jpg', 'PCB 背面实物'],
                                  ].map(([file, title]) => {
                                    const image = './assets/images/' + file;
                                    return (
                                      <button
                                        type="button"
                                        key={file}
                                        className="group cursor-zoom-in overflow-hidden rounded-xl bg-gray-50"
                                        onClick={() => setLightbox({ image, title })}
                                      >
                                        <img
                                          src={image}
                                          alt={title}
                                          loading="lazy"
                                          className="w-full object-contain"
                                        />
                                        <span className="flex items-center justify-center gap-2 py-2.5 text-xs font-bold">
                                          {title}
                                          <ZoomIn size={14} />
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              ) : (
                                <>
                                  <h6 className="px-4 py-3 text-sm font-bold">
                                    Motor-CAD 电磁仿真
                                  </h6>
                                  <Film
                                    preview={setLightbox}
                                    name="motor"
                                    title="电机建模、绕组设计与求解"
                                  />
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/[0.07] bg-white py-9">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4">
          <div>
            <div className="text-base font-semibold tracking-tight text-[#14171F]">
              {PROFILE.name}
            </div>
            <div className="mt-1 space-y-0.5 text-xs text-[#5C6370]">
              <div>
                {PROFILE.educations[0].school} · {PROFILE.educations[0].college} · {PROFILE.educations[0].major}（{PROFILE.educations[0].badge}）
              </div>
              <div>
                {PROFILE.educations[1].school} · {PROFILE.educations[1].college} · {PROFILE.educations[1].major}（{PROFILE.educations[1].badge}）
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full">
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, 'phone')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-2 text-xs font-medium text-[#14171F] cursor-pointer"
            >
              {copiedField === 'phone' ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Phone className="h-3.5 w-3.5 text-[#0066CC]" />
              )}
              <span className="font-mono-tech">{PROFILE.phone}</span>
              <Copy className="h-3 w-3 text-[#8C93A0]" />
            </button>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'email')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#161920] px-4 py-2 text-xs font-medium text-white cursor-pointer"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>邮箱已复制</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5" />
                  <span className="font-mono-tech">{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      <LightboxModal
        image={lightbox?.image ?? null}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
