import { Bench, Film } from '../components/Film';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Check,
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
    tag:'2025 ROBOCON  /  飞身上篮', title:'发射机构与整车集成',
    metrics:[['+95','%','转矩裕量提升'],['+40','%','有效射程提升'],['90','%','投篮命中率'],['0','次','赛场故障']]
  },
  swerve: {
    tag:'2025 ROBOCON  /  移动底盘', title:'高速舵轮与轮毂轻量化',
    metrics:[['8','m/s','底盘最高速度'],['3.5','N·m','单轮最大力矩'],['30','%','轮毂减重'],['1.4','kg','单套舵轮质量']]
  },
  'rv-joint': {
    tag:'2026 ROBOCON  /  武林探秘', title:'FA 型中空 RV 关节模组',
    metrics:[['12','N·m','额定输出扭矩'],['≤40','弧分','重复定位精度'],['78','%','机械效率'],['1:31','','减速比']]
  }
}
function ProductHeader({id}:{id:ProductTabId}){
  const product=products[id]
  return <div className="spec-strip">
    <div><p>{product.tag}</p><h3>{product.title}</h3></div>
    <dl>{product.metrics.map(([value,unit,label])=>
      <div key={label}><dt>{label}</dt><dd>{value}<small>{unit}</small></dd></div>
    )}</dl>
  </div>
}

export function DesktopApp() {
  const [activeProduct, setActiveProduct] = useState<ProductTabId>('r1-robot');
  const [activeSubsystemId, setActiveSubsystemId] = useState(RV_SUBSYSTEMS[0].id);
  const [lightbox, setLightbox] = useState<{
    image: string;
    title: string;
    subtitle?: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const activeSubsystem =
    RV_SUBSYSTEMS.find((s) => s.id === activeSubsystemId) ?? RV_SUBSYSTEMS[0];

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
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#14171F]">
      <Navbar activeProduct={activeProduct} onSelectProduct={setActiveProduct} />

      {/* ============================================================
          SECTION 1: CERAMIC WHITE HERO PROFILE (CLEAN, SPACIOUS, NO RC LOGOS)
         ============================================================ */}
      <section
        id="profile"
        className="hero-mist-gradient hero-with-emblem border-b border-black/[0.06] scroll-mt-14 py-5 sm:py-7"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="hero-emblem-medallion" aria-hidden="true">
            <img src="./assets/images/bg-mark-v2.svg" alt="" className="hero-mark-main" />
          </div>
          <div className="relative z-10 profile-grid grid">
            {/* Identity and experience */}
            <div className="min-w-0 profile-intro">
              <div className="identity flex items-center gap-3.5 sm:gap-5">
                <div className="portrait portrait-v2 shrink-0 overflow-hidden bg-[#ECEEF2] ring-1 ring-black/10">
                  <img
                    fetchPriority="high" src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full bg-[#0066CC]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#0066CC]">
                    求职意向 · {PROFILE.role}
                  </span>
                  <h1 className="mt-1.5 text-4xl font-semibold tracking-[-0.03em] text-[#14171F] sm:text-5xl">
                    {PROFILE.name}
                  </h1>
                </div>
              </div>

              <div className="edu-panel mt-3.5" aria-label="教育背景">
                {PROFILE.educations.map((edu) => (
                  <div
                    key={edu.school}
                    className={`edu-row ${edu.primary ? 'is-primary' : 'is-secondary'}`}
                  >
                    <div className="edu-main">
                      <span className="edu-dot" aria-hidden="true" />
                      <strong className="edu-school">{edu.school}</strong>
                      <span className="edu-badge">{edu.badge}</span>
                      <span className="edu-major">
                        {edu.college} · {edu.major}
                      </span>
                    </div>
                    <span className="edu-period font-mono-tech">{edu.period}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3.5 w-full space-y-2.5 text-[#3A404C] resume-justify">
                {PROFILE.summaryParagraphs.map((para, i) => (
                  <p key={i}><strong>{para.lead}</strong>{para.detail.slice(0, -7)}<span className="sm:whitespace-nowrap">{para.detail.slice(-7)}</span></p>
                ))}
              </div>

              <p className="availability">
                <CalendarCheck size={18} aria-hidden="true" />
                <span>可立即到岗，连续稳定实习 6 个月以上。</span>
              </p>
              <div className="contacts flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#161920] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#0066CC] cursor-pointer"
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
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-medium text-[#14171F] transition hover:border-[#0066CC] hover:text-[#0066CC] cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Mail className="h-3.5 w-3.5 text-[#0066CC]" />
                  )}
                  <span className="font-mono-tech">{PROFILE.email}</span>
                </button>
              </div>
            </div>

            <div className="profile-details">
              <dl className="credentials">
                <div><dt>本科 GPA / 5.0</dt><dd>{PROFILE.gpa.split(' ')[0]}</dd></div>
                <div><dt>国家级竞赛</dt><dd>{PROFILE.nationalAwardsCount}</dd></div>
                <div><dt>英语六级</dt><dd>{PROFILE.english}</dd></div>
              </dl>
              <div
                className="profile-glass"
                onPointerMove={({ currentTarget, clientX, clientY, pointerType }) => {
                  if (pointerType !== 'mouse') return;
                  const bounds = currentTarget.getBoundingClientRect();
                  currentTarget.style.setProperty('--light-x', (clientX - bounds.left) + 'px');
                  currentTarget.style.setProperty('--light-y', (clientY - bounds.top) + 'px');
                }}
              >
                <div className="skills">
                  <h2>工程技术栈</h2>
                  <dl>
                    {PROFILE.skillGroups.map(({label, parts}) => (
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
                    {PROFILE.courses.map(({name, score}) => (
                      <div key={name}><dt>{name}</dt><dd>{score}</dd></div>
                    ))}
                  </dl>
                  <p>{PROFILE.programNote}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Categorized Collapsible 8-Award Showcase */}
          <div className="mt-5">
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
        </div>
      </section>

      {/* ============================================================
          SECTION 2: ROBOCON SEASONS SHOWCASE (REAL PHOTOS + PROMINENT LOGOS)
         ============================================================ */}
      <section
        id="seasons"
        className="scroll-mt-14 border-b border-black/[0.06] bg-white py-6 sm:py-7"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Prominent RC & GDUT Team Identity Banner — Immediately Eye-Catching */}
          <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0066CC]">
                ROBOCON ENGINEERING EXPERIENCE
              </div>
              <h2 className="mt-1.5 text-3xl font-semibold tracking-[-0.025em] text-[#14171F] sm:text-4xl">
                ROBOCON 赛季历程
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5C6370]">
                广东工业大学 · 粤港机器人学院 RC 战队核心成员，历经两届全国大学生机器人大赛，从核心机构主力成长为二队项目管理与通用关节全栈负责人。
              </p>
            </div>

            {/* Large, Crisp, Unmissable Official Logos */}
            <div className="flex items-center gap-3 self-start rounded-2xl border border-black/[0.08] bg-white px-4 py-4 shadow-sm sm:gap-5 sm:px-6 lg:self-center">
              <img
                src="./assets/images/rc-badge.png"
                alt="ROBOCON 全国大学生机器人大赛标志"
                className="h-12 w-auto scale-[1.4] object-contain sm:h-14"
              />
              <div className="h-10 w-px bg-black/10" />
              <div className="flex items-center gap-3">
                <img
                  src="./assets/images/gdut-rc-logo.png"
                  alt="粤港机器人学院与广工RC战队队徽"
                  className="h-12 w-auto object-contain sm:h-14"
                />
                <div className="text-left">
                  <div className="text-xs font-semibold text-[#14171F]">
                    粤港机器人学院
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2 Season Hero Photo Cards (Embedding rc-2025.jpg & rc-2026.jpg) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {SEASONS.map((season) => (
              <div
                key={season.id}
                className="graphite-panel group flex flex-col overflow-hidden rounded-3xl text-white"
              >
                {/* Real Season Competition / Robot Photo */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0E1117]">
                  <img
                    loading="lazy" decoding="async" src={season.image}
                    alt={season.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13161D] via-[#13161D]/25 to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#0066CC] px-3 py-1 text-xs font-semibold text-white shadow-sm">
                      {season.role}
                    </span>
                    <span className="rounded-full bg-black/60 px-3 py-1 font-mono-tech text-[11px] text-white/85 backdrop-blur-md">
                      {season.yearLabel}
                    </span>
                  </div>
                </div>

                {/* Season Narrative + Achievements + Direct Action Buttons */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      {season.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-6 text-white/75 sm:text-sm">
                      {season.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {season.achievements.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/85"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
                    {season.actions.map((act) => (
                      <button
                        key={act.target}
                        type="button"
                        onClick={() => openProduct(act.target)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#14171F] transition hover:bg-[#0071E3] hover:text-white cursor-pointer"
                      >
                        <span>{act.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: PRECISION SILVER-GRAY PRODUCT SHOWCASE STAGE
         ============================================================ */}
      <section
        id="product-stage"
        className="stage-silver-surface scroll-mt-14 py-7 sm:py-9"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Pure Section Title */}
          <div className="lineup">
            <h2>自研硬件</h2>
            <div role="group" aria-label="选择产品">
              {PRODUCT_TABS.map(({id,title,icon:Icon})=>(
                <button key={id} aria-pressed={activeProduct===id} onClick={()=>setActiveProduct(id)}>
                  <Icon size={17}/>{title}
                </button>
              ))}
            </div>
          </div>

          {/*
              ACTIVE PRODUCT DETAIL VIEW
             ============================================================ */}
          <div className="mt-4">
            <AnimatePresence mode="wait">
              {/* -------------------- PRODUCT 01: R1 ROBOT -------------------- */}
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
                  {/* Seamless 3D Model Viewer */}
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

                  {/* Detailed Resume-Backed Engineering Cards */}
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="precision-card rounded-2xl p-6">
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                        01 / 驱动与锁止机构创新
                      </div>
                      <h4 className="mt-1.5 text-lg font-semibold text-[#14171F]">
                        双 6374 电机对轴直驱与双边 CNC 带轮锁止
                      </h4>
                      <p className="mt-2.5 text-sm leading-7 text-[#5C6370]">
                        自研双 6374 电机对轴直驱同步带发射方案，创新性设计双边 CNC 带轮锁止机构实现可靠对轴连接。在有限的机构尺寸与加速行程内，将瞬时驱动力和转矩裕量提升 95%，有效射程提升 40%。
                      </p>
                    </div>
                    <div className="precision-card rounded-2xl p-6">
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                        02 / 精度控制与整机总装
                      </div>
                      <h4 className="mt-1.5 text-lg font-semibold text-[#14171F]">
                        极简快维架构与整机加工装配落地
                      </h4>
                      <p className="mt-2.5 text-sm leading-7 text-[#5C6370]">
                        采用电机直驱方案，维护方便、重复发射精度极高，射球命中率梯度提升至 90%，整个赛事期间发射机构零故障运行；独立完成从结构设计、CNC 加工跟进到第五版整机装配集成的全流程工作。
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* -------------------- PRODUCT 02: R1/R2 SWERVE -------------------- */}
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
                  {/* Seamless 3D Model Viewer with Prominent R1 / R2 Switcher */}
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

                  {/* Engineering Architecture Details from Resume */}
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="precision-card rounded-2xl p-6">
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                        01 / 传动选型与精密制造工艺
                      </div>
                      <h4 className="mt-1.5 text-lg font-semibold text-[#14171F]">
                        45# 钢热处理行星箱 + 6061 铝合金防尘防水集成
                      </h4>
                      <p className="mt-2.5 text-sm leading-7 text-[#5C6370]">
                        R2 轮向驱动采用 MAD4219 电机搭配自研行星减速箱，航向驱动采用 M2006 电机；减速箱核心构件采用 45# 钢经线切割与热处理工艺保障承载强度，主体采用 6061 铝合金 CNC 成型，模组化集成保障防尘防水性能。
                      </p>
                    </div>
                    <div className="precision-card rounded-2xl p-6">
                      <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                        02 / ANSYS 拓扑优化轻量化
                      </div>
                      <h4 className="mt-1.5 text-lg font-semibold text-[#14171F]">
                        载荷路径驱动重构，三套舵轮仅占整车 16.15%
                      </h4>
                      <p className="mt-2.5 text-sm leading-7 text-[#5C6370]">
                        基于 ANSYS 对轮毂及核心承载部件开展静力学分析与拓扑优化，结合载荷传递路径、应力集中区域及加工制造约束进行多轮仿真迭代，在满足设计强度前提下实现轮毂单件减重约 30%，单套舵轮控制在 1.4 kg。
                      </p>
                    </div>
                  </div>

                  {/* ANSYS Simulation Showcase */}
                  <div className="precision-card rounded-3xl p-6">
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0066CC]">
                          ANSYS SIMULATION RESULTS
                        </div>
                        <h4 className="mt-1 text-xl font-semibold text-[#14171F]">
                          轮毂轻量化与强度验证
                        </h4>
                      </div>
                      <span className="text-xs text-[#5C6370]">
                        点击云图放大查看
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            image: './assets/images/fea-topo.png',
                            title: 'R2 轮毂轻量化 · 应力应变分析与拓扑优化',
                            subtitle: '结合加工约束多轮重构迭代，轮毂单件减重约 30%',
                          })
                        }
                        className="group overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F5F6F9] text-left transition hover:border-[#0066CC] cursor-pointer"
                      >
                        <div className="relative w-full overflow-hidden bg-white">
                          <img
                            loading="lazy" src="./assets/images/fea-topo.jpg"
                            alt="ANSYS 应力应变分析与拓扑优化"
                            className="block w-full h-auto transition duration-500 group-hover:scale-[1.03]"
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
                        className="group overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F5F6F9] text-left transition hover:border-[#0066CC] cursor-pointer"
                      >
                        <div className="relative w-full overflow-hidden bg-white">
                          <img
                            loading="lazy" src="./assets/images/fea-static.jpg"
                            alt="ANSYS 静力学校核"
                            className="block w-full h-auto transition duration-500 group-hover:scale-[1.03]"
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

              {/* -------------------- PRODUCT 03: RV JOINT FULL-STACK -------------------- */}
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
                      <h4>实物样机<span>RV6010</span></h4>
                      <Film name="prototype" title="关节模组实物样机" preview={setLightbox}/>
                      <p>从驱动板到输出法兰，查看无框电机、减速器与控制硬件的装配布局。</p>
                    </div>
                  </div>
                  <Bench preview={setLightbox}/>
                  {/* 4-Pillar Full-Stack Architecture with Unmistakable Tactile Buttons */}
                  <div className="precision-card rounded-3xl p-6 sm:p-8">
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0066CC]">
                          FULL-STACK ARCHITECTURE
                        </div>
                        <h4 className="mt-1 text-2xl font-semibold tracking-tight text-[#14171F]">
                          关节模组设计细节
                        </h4>
                      </div>
                      <span className="text-xs text-[#5C6370]">
                        
                      </span>
                    </div>

                    {/* Tactile Segmented Subsystem Dock */}
                    <div className="segmented-dock rounded-2xl p-1.5">
                      <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-4">
                        {RV_SUBSYSTEMS.map((sub) => {
                          const active = sub.id === activeSubsystem.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => setActiveSubsystemId(sub.id)}
                              className={`group rounded-xl p-3.5 text-left transition cursor-pointer ${
                                active
                                  ? 'bg-[#161920] text-white shadow-sm'
                                  : 'bg-white text-[#14171F] hover:ring-1 hover:ring-[#0066CC]/40'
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
                                {!active && (
                                  <ArrowRight className="h-3 w-3 text-[#8C93A0] transition group-hover:translate-x-0.5 group-hover:text-[#0066CC]" />
                                )}
                              </div>
                              <div className="mt-1.5 text-sm font-semibold">
                                {sub.title}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Active Subsystem Detail Stage */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSubsystem.id} data-module={activeSubsystem.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="mt-6 rounded-2xl border border-black/[0.06] bg-[#F5F6F9] p-5 sm:p-7"
                      >
                        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                          <div
                            className={
                              activeSubsystem.mediaType
                                ? 'lg:col-span-6'
                                : 'lg:col-span-12'
                            }
                          >
                            <h5 className="text-xl font-semibold text-[#14171F]">
                              {activeSubsystem.title}
                            </h5>
                            <p className="mt-1 text-xs text-[#5C6370] sm:text-sm">
                              {activeSubsystem.subtitle}
                            </p>

                            <div className={activeSubsystem.mediaType ? "module-data" : "module-data wide"}>
                              {activeSubsystem.metrics.map((m) => (
                                <div
                                  key={m.label}
                                  className="rounded-xl border border-black/[0.06] bg-white px-3.5 py-3"
                                >
                                  <div className="font-mono-tech text-sm font-semibold text-[#14171F] sm:text-base">
                                    {m.value}
                                  </div>
                                  <div className="mt-0.5 text-[11px] text-[#5C6370]">
                                    {m.label}
                                  </div>
                                </div>
                              ))}
                            </div>

                            <ul className="mt-5 space-y-2.5">
                              {activeSubsystem.points.map((pt, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm leading-7 text-[#3A404C]"
                                >
                                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066CC]" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                            {activeSubsystem.id==='foc-host' && <a className="mt-3 inline-block text-sm font-semibold text-blue-700" href="#bench">查看位置环实测与上位机回读 ↑</a>}
                          </div>

                          {activeSubsystem.mediaType && (
                            <div className="min-w-0 self-center overflow-hidden rounded-2xl border border-black/10 bg-white lg:col-span-6">
                              {activeSubsystem.mediaType === 'pcb' ? (
                                <div className="pcb-gallery grid grid-cols-2 gap-2 p-2">
                                  {[
                                    ['pcb-eda-front.png', 'EDA 正面设计图'],
                                    ['pcb-eda-back.png', 'EDA 背面设计图'],
                                    ['pcb-front.jpg', 'PCB 正面实物'],
                                    ['pcb-back.jpg', 'PCB 背面实物'],
                                  ].map(([file, title]) => {
                                    const image = './assets/images/' + file
                                    return <button type="button" key={file} className="group cursor-zoom-in overflow-hidden rounded-xl bg-gray-50" onClick={()=>setLightbox({image,title})}>
                                      <img src={image} alt={title} loading="lazy" className="w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                                      <span className="flex items-center justify-center gap-2 py-3 text-xs font-bold">{title}<ZoomIn size={14}/></span>
                                    </button>
                                  })}
                                </div>
                              ) : (
                                <>
                                  <h6 className="px-4 py-3 text-sm font-bold">Motor-CAD 电磁仿真</h6>
                                  <Film preview={setLightbox} name="motor" title="电机建模、绕组设计与求解" />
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

      {/* ============================================================
          FOOTER: CLEAN PRECISION CONTACT BAR
         ============================================================ */}
      <footer className="border-t border-black/[0.07] bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="text-lg font-semibold tracking-tight text-[#14171F]">
              {PROFILE.name}
            </div>
            <div className="mt-1 space-y-0.5 text-xs text-[#5C6370]">
              <div>
                {PROFILE.educations[0].school} · {PROFILE.educations[0].college} · {PROFILE.educations[0].major}（{PROFILE.educations[0].badge}，{PROFILE.educations[0].period}）
              </div>
              <div>
                {PROFILE.educations[1].school} · {PROFILE.educations[1].college} · {PROFILE.educations[1].major}（{PROFILE.educations[1].badge}，{PROFILE.educations[1].period}）
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, 'phone')}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-medium text-[#14171F] transition hover:border-[#0066CC] hover:text-[#0066CC] cursor-pointer"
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
              className="inline-flex items-center gap-2 rounded-full bg-[#161920] px-5 py-2 text-xs font-medium text-white transition hover:bg-[#0066CC] cursor-pointer"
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
