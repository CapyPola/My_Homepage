import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppTheme } from '../../types';
import GlassFolder, { FolderFile } from '../ui/glass-folder-cards';
import FlexCarousel from '../ui/FlexCarousel';
import MicroSlats from '../MicroSlats';
import { LOMOGRAPHY_PHOTOS } from '../../data/photos_lomography';
import { PHOTOS as SX70_PHOTOS } from '../../data/photos';
import { POLAROID_180_PHOTOS } from '../../data/photos_180';
import {
  Github,
  Instagram,
  Globe,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
  Layers,
  Monitor,
  Layout,
  CheckCircle2,
  HelpCircle,
  Menu,
  X,
  Maximize2,
  Sliders,
  RotateCcw,
  Palette
} from 'lucide-react';

interface LandingThemeProps {
  onThemeChange: (theme: AppTheme) => void;
  key?: string;
}

type PhotoCategory = 'sx70' | 'instax' | 'film';

const PALETTES = [
  { name: '赛博紫', color: '#A855F7', glint: '#FFFFFF' },
  { name: '极光青', color: '#06B6D4', glint: '#67E8F9' },
  { name: '翡翠绿', color: '#10B981', glint: '#A7F3D0' },
  { name: '熔岩红', color: '#F43F5E', glint: '#FECDD3' },
  { name: '琥珀金', color: '#F59E0B', glint: '#FDE68A' },
  { name: '霓虹粉', color: '#EC4899', glint: '#FBCFE8' },
  { name: '靛蓝夜', color: '#6366F1', glint: '#C7D2FE' },
  { name: '蔚蓝海', color: '#3B82F6', glint: '#93C5FD' },
];

const THEMES_LIST: { id: AppTheme; nameZh: string; label: string; icon: React.ReactNode }[] = [
  { id: 'desk', nameZh: '复古桌面', label: 'DESK', icon: <Monitor size={14} /> },
  { id: 'landing', nameZh: '极简主页', label: 'EDITORIAL', icon: <Layout size={14} /> }
];

const PORTFOLIO_PROJECTS = [
  {
    id: 'xmas',
    title: 'Merry Christmas 3D',
    category: '3D 互动体验',
    description: '基于 Three.js 打造的沉浸式三维圣诞雪夜与互动贺卡工坊，重现温馨惬意的节日氛围。',
    url: 'https://xmas.capypola.cn/',
    tag: 'THREE.JS / SHADER',
    badge: '3D 动画'
  },
  {
    id: 'dots',
    title: 'Halftone Printing',
    category: '复古视觉重构',
    description: '将输入图像解构重组为经典印刷复古半色调网点与高阶网屏纹理。',
    url: 'https://dots.capypola.cn/',
    tag: 'CANVAS / MATRIX',
    badge: '图像算法'
  },
  {
    id: 'snowstorm',
    title: 'SnowStorm Particle',
    category: 'MC 粒子可视化',
    description: '专为《我的世界》设计的粒子特效可视化配置与代码在线生成工具。',
    url: 'https://vex.capypola.cn/',
    tag: 'MINECRAFT / VEX',
    badge: '代码生成'
  },
  {
    id: 'polatools',
    title: 'Pola Tools',
    category: '前端实用工具集',
    description: '实用极简前端小工具库，提供高效图像处理与日常前端开发辅助。',
    url: 'https://polatools.capypola.cn/',
    tag: 'UTILITIES / TOOLKIT',
    badge: '实用工具'
  },
  {
    id: 'perler',
    title: 'Perler Bead Pixel',
    category: '像素与图案转换',
    description: '像素化画板与拼豆图案转换工具，将任意图像精准转为标准拼豆矩阵。',
    url: 'https://perlerbead.capypola.cn/',
    tag: 'PIXEL ART / MATRIX',
    badge: '像素艺术'
  },
  {
    id: 'blog',
    title: 'CapyPola Blog',
    category: '主站与全景索引',
    description: 'CapyPola 个人主页与技术博客，分享胶片摄影、外设设计与前端开发。',
    url: 'https://capypola.cn/',
    tag: 'PORTFOLIO / BLOG',
    badge: '个人主页'
  }
];



const FAQ_ITEMS = [
  {
    question: 'CapyPola Lab 包含哪些核心应用与项目？',
    answer: 'CapyPola Lab 包含圣诞 3D 贺卡、半色调印刷生成器、MC 粒子代码工坊、极简前端工具集、拼豆像素转化器以及 CapyPola 博客等多个独立 Web 应用。'
  },
  {
    question: '这些项目是否支持免费在线使用？',
    answer: '是的，所有工具与展示项目均完全免费并面向所有开发者与创作者开放，您可以随时在线体验。'
  },
  {
    question: '如何在不同的主题风格之间快速切换？',
    answer: '您可以随时点击顶部悬浮栏或导航栏中的“主题切换”按钮，在复古桌面、微百叶浪涌与极简主页三款主题间自由切换。'
  },
  {
    question: '项目是否对移动端设备进行了优化？',
    answer: '所有页面均遵循响应式排版设计，在手机（390px+）与桌面端均能保持流畅优雅的阅读与交互体验。'
  },
  {
    question: '项目使用了哪些前端技术栈？',
    answer: '主要技术栈包括 React、TypeScript、Tailwind CSS、Motion (Framer Motion)、Three.js 与 OGL 渲染引擎。'
  },
  {
    question: '如何联系 CapyPola 或获取最新动态？',
    answer: '欢迎通过 GitHub、小红书以及 Instagram 关注项目更新，或直接访问主站 capypola.cn 阅读最新技术文章。'
  }
];

export default function LandingTheme({ onThemeChange }: LandingThemeProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // WATERFALL MODAL & CATEGORY STATE
  const [isWaterfallOpen, setIsWaterfallOpen] = useState(false);
  const [activePhotoCategory, setActivePhotoCategory] = useState<PhotoCategory>('sx70');
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  // PRELOAD ALL ALBUM PHOTOS INTO BROWSER CACHE
  useEffect(() => {
    const allUrls = [
      ...SX70_PHOTOS.map(p => p.url),
      ...POLAROID_180_PHOTOS.map(p => p.url),
      ...LOMOGRAPHY_PHOTOS.map(p => p.url)
    ];
    allUrls.forEach((url) => {
      if (url) {
        const img = new Image();
        img.src = url;
      }
    });
  }, []);

  // MICROSLATS PARAMETERS & INTERACTIVE STATE
  const [randomPalette] = useState(() => PALETTES[Math.floor(Math.random() * PALETTES.length)]);
  const [slatColor, setSlatColor] = useState(randomPalette.color);
  const [slatGlint, setSlatGlint] = useState(randomPalette.glint);
  const [slatWidth, setSlatWidth] = useState(5);
  const [slatHeight, setSlatHeight] = useState(5);
  const [slatGap, setSlatGap] = useState(1.5);
  const [slatRoundness, setSlatRoundness] = useState(0.75);
  const [cursorStrength, setCursorStrength] = useState(1.5);
  const [swirl, setSwirl] = useState(0.4);
  const [trail, setTrail] = useState(1.4);
  const [interactive, setInteractive] = useState(true);
  const [isSlatsSettingsOpen, setIsSlatsSettingsOpen] = useState(false);

  const resetSlatsParams = () => {
    const fresh = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    setSlatColor(fresh.color);
    setSlatGlint(fresh.glint);
    setSlatWidth(5);
    setSlatHeight(5);
    setSlatGap(1.5);
    setSlatRoundness(0.75);
    setCursorStrength(1.5);
    setSwirl(0.4);
    setTrail(1.4);
    setInteractive(true);
  };

  // 1. FOLDER 1: 3 ACCURATE ALBUM CARDS WITH RANDOMIZED THUMBNAILS FROM CORRESPONDING DATASETS
  const photoFolderFiles = useMemo<FolderFile[]>(() => {
    const randomSx70 = SX70_PHOTOS[Math.floor(Math.random() * SX70_PHOTOS.length)]?.url || "https://bu.dusays.com/2026/06/12/6a2bf3838238b.png";
    const randomInstax = POLAROID_180_PHOTOS[Math.floor(Math.random() * POLAROID_180_PHOTOS.length)]?.url || "https://bu.dusays.com/2026/06/14/6a2d8c22b1d18.png";
    const randomFilm = LOMOGRAPHY_PHOTOS[Math.floor(Math.random() * LOMOGRAPHY_PHOTOS.length)]?.url || "https://bu.dusays.com/2026/06/13/6a2cb4e9ef930.png";

    return [
      {
        name: "宝丽来 SX-70 相册",
        meta: `SX-70 · ${SX70_PHOTOS.length} PHOTOS`,
        image: randomSx70
      },
      {
        name: "富士 Instant / 180",
        meta: `POLAROID 180 · ${POLAROID_180_PHOTOS.length} PHOTOS`,
        image: randomInstax
      },
      {
        name: "Lomography 35mm 胶片",
        meta: `FILM ROLLS · ${LOMOGRAPHY_PHOTOS.length} PHOTOS`,
        image: randomFilm
      }
    ];
  }, []);

  // 2. FOLDER 2: INTERACTIVE PROJECTS & WEB LINKS (action="none", 6 items with pagination!)
  const linkFolderFiles: FolderFile[] = [
    {
      name: "Merry Christmas 3D",
      meta: "THREE.JS / SHADER",
      image: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fxmas.capypola.cn%2F?w=600&h=400",
      href: "https://xmas.capypola.cn/"
    },
    {
      name: "Halftone Printing",
      meta: "HALFTONE LAB",
      image: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fdots.capypola.cn%2F?w=600&h=400",
      href: "https://dots.capypola.cn/"
    },
    {
      name: "SnowStorm Particle",
      meta: "MC VEX TOOL",
      image: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fvex.capypola.cn%2F?w=600&h=400",
      href: "https://vex.capypola.cn/"
    },
    {
      name: "Pola Tools Utility",
      meta: "FRONTEND TOOLKIT",
      image: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fpolatools.capypola.cn%2F?w=600&h=400",
      href: "https://polatools.capypola.cn/"
    },
    {
      name: "Perler Bead Pixel",
      meta: "PIXEL ART MATRIX",
      image: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fperlerbead.capypola.cn%2F?w=600&h=400",
      href: "https://perlerbead.capypola.cn/"
    },
    {
      name: "CapyPola Blog",
      meta: "PORTFOLIO & BLOG",
      image: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fcapypola.cn%2F?w=600&h=400",
      href: "https://capypola.cn/"
    }
  ];

  // 3. FOLDER 3: CONTACT & SOCIAL PROFILES (action="none", 4 items with pagination!)
  const contactFolderFiles: FolderFile[] = [
    {
      name: "GitHub Profile I",
      meta: "@1477017264",
      image: "https://github.com/1477017264.png",
      href: "https://github.com/1477017264"
    },
    {
      name: "GitHub Profile II",
      meta: "@CapyPola",
      image: "https://github.com/CapyPola.png",
      href: "https://github.com/CapyPola"
    },
    {
      name: "小红书 (Xiaohongshu)",
      meta: "@CapyPola",
      image: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.xiaohongshu.com%2Fuser%2Fprofile%2F5bf4ddf7b1ead600013fc02d?w=600&h=400",
      href: "https://www.xiaohongshu.com/user/profile/5bf4ddf7b1ead600013fc02d"
    },
    {
      name: "Instagram",
      meta: "@capypola",
      image: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.instagram.com%2Fcapypola?w=600&h=400",
      href: "https://www.instagram.com/capypola"
    }
  ];

  const getCategoryHeaderInfo = () => {
    switch (activePhotoCategory) {
      case 'sx70':
        return { title: '宝丽来相册', subtitle: '我拍的一些宝丽来' };
      case 'instax':
        return { title: '拍立得相册', subtitle: 'RB67和Polaroid Model 180拍的' };
      case 'film':
        return { title: '胶片相册', subtitle: '我拍的一些胶片' };
      default:
        return { title: '宝丽来相册', subtitle: '我拍的一些宝丽来' };
    }
  };

  const carouselItems = useMemo(() => {
    switch (activePhotoCategory) {
      case 'sx70':
        return SX70_PHOTOS.map((p, i) => ({
          src: p.url,
          title: `宝丽来 SX-70 #${i + 1}`,
          subtitle: 'Polaroid SX-70',
          alt: `宝丽来照片 #${i + 1}`
        }));
      case 'instax':
        return POLAROID_180_PHOTOS.map((p, i) => ({
          src: p.url,
          title: `拍立得 180 #${i + 1}`,
          subtitle: 'RB67 & Polaroid 180',
          alt: `拍立得照片 #${i + 1}`
        }));
      case 'film':
        return LOMOGRAPHY_PHOTOS.map((p, i) => ({
          src: p.url,
          title: `35mm 胶片 #${i + 1}`,
          subtitle: 'Lomography Film',
          alt: `胶片照片 #${i + 1}`
        }));
      default:
        return SX70_PHOTOS.map((p, i) => ({
          src: p.url,
          title: `宝丽来 SX-70 #${i + 1}`,
          subtitle: 'Polaroid SX-70',
          alt: `宝丽来照片 #${i + 1}`
        }));
    }
  }, [activePhotoCategory]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isWaterfallOpen) {
        setIsWaterfallOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWaterfallOpen]);

  const handlePhotoCardSelect = (index: number) => {
    // Map index (0: sx70, 1: instax, 2: film)
    if (index === 0) setActivePhotoCategory('sx70');
    else if (index === 1) setActivePhotoCategory('instax');
    else if (index === 2) setActivePhotoCategory('film');
    setIsWaterfallOpen(true);
  };

  return (
    <div className="relative h-screen w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth bg-[#181818] text-stone-100 font-sans selection:bg-stone-700 selection:text-white" style={{ fontFamily: "'Geist', 'Manrope', system-ui, sans-serif" }}>
      
      {/* BACKGROUND MICROSLATS CANVAS (VIVID, NO DARK MASK, MOUSE INTERACTIVE) */}
      <div className="fixed inset-0 z-0 pointer-events-auto opacity-100">
        <MicroSlats
          preset="swell"
          color={slatColor}
          glintColor={slatGlint}
          backgroundColor="#08080c"
          slatWidth={slatWidth}
          slatHeight={slatHeight}
          gap={slatGap}
          roundness={slatRoundness}
          interactive={interactive}
          cursorStrength={cursorStrength}
          cursorSize={45}
          swirl={swirl}
          trail={trail}
          lean={0.3}
          scale={1.2}
          speed={0.5}
          chop={0.4}
          glint={0.8}
          contrast={1.2}
          perspective={0.5}
          paused={isWaterfallOpen}
        />
      </div>

      <div className="relative z-10">
      {/* FLOATING TOP NAVIGATION BAR WITH FROSTED GLASS */}
      <nav
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl bg-[#18181c]/10 border border-stone-700/80 rounded-full px-4 py-2 flex items-center justify-between shadow-2xl transition-all"
        style={{
          backdropFilter: 'blur(8px) saturate(170%)',
          WebkitBackdropFilter: 'blur(8px) saturate(170%)'
        }}
      >
        <div className="flex items-center gap-2 pl-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="title-3 text-stone-100 font-semibold tracking-tight">CapyPola Lab</span>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-300">
          <a href="#hero" onClick={(e) => { e.preventDefault(); document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors">概览</a>
          <a href="#folders" onClick={(e) => { e.preventDefault(); document.querySelector('#folders')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors">作品</a>
          <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors">应用</a>
          <a href="#faq" onClick={(e) => { e.preventDefault(); document.querySelector('#faq')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors">常见问题</a>
        </div>

        <div className="flex items-center gap-2">
          {/* BACKGROUND SETTINGS TRIGGER BUTTON */}
          <button
            onClick={() => setIsSlatsSettingsOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18181c]/10 hover:bg-[#18181c]/30 border border-stone-600/80 text-xs text-stone-200 transition-colors cursor-pointer backdrop-blur-md saturate-[170%]"
            title="调节动态背景参数"
          >
            <Sliders size={13} className="text-cyan-300" />
            <span className="font-mono text-[11px] font-medium hidden sm:inline">背景设置</span>
          </button>

          <div className="hidden sm:flex items-center gap-0.5 px-1 py-0.5 rounded-full bg-[#18181c]/10 backdrop-blur-md saturate-[170%]">
            {THEMES_LIST.map((t) => (
              <button
                key={t.id}
                onClick={() => onThemeChange(t.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  t.id === 'landing'
                    ? 'bg-white/20 text-white font-semibold shadow-inner border border-white/20'
                    : 'text-stone-300 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                {t.icon}
                <span className="text-[11px]">{t.nameZh}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full text-stone-300 hover:text-white transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU PANEL */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-40 bg-[#18181c]/10 border border-stone-700/80 rounded-2xl p-6 shadow-2xl md:hidden space-y-4 backdrop-blur-xl saturate-[170%]"
          >
            <div className="flex flex-col gap-3 font-medium text-stone-200">
              <a href="#hero" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' }); }} className="py-2 border-b border-stone-800">概览</a>
              <a href="#folders" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); document.querySelector('#folders')?.scrollIntoView({ behavior: 'smooth' }); }} className="py-2 border-b border-stone-800">作品</a>
              <a href="#projects" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="py-2 border-b border-stone-800">应用</a>
              <a href="#faq" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); document.querySelector('#faq')?.scrollIntoView({ behavior: 'smooth' }); }} className="py-2">常见问题</a>
            </div>
            <div className="pt-2 flex items-center justify-between border-t border-stone-800">
              <span className="text-xs font-mono text-stone-400">切换主题:</span>
              <div className="flex gap-1.5">
                {THEMES_LIST.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      onThemeChange(t.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-2.5 py-1 text-xs font-mono rounded-lg border ${
                      t.id === 'landing' ? 'bg-[#272727] text-white border-stone-500' : 'bg-stone-800 text-stone-300 border-stone-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="hero" className="relative snap-start snap-always min-h-screen pt-32 pb-24 md:pt-40 md:pb-28 px-4 sm:px-6 max-w-5xl mx-auto text-center flex flex-col justify-center items-center space-y-8">
        <div className="max-w-[680px] mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-wrap-balance leading-tight bg-gradient-to-r from-[#FFFFFF] to-[#9B9B9B] bg-clip-text text-transparent">
            CapyPola
            <br />
            Personal navigation page
          </h1>
        </div>

        <div className="pt-6 border-t border-stone-800/80 max-w-xl mx-auto flex items-center justify-center gap-6 text-xs text-stone-400 font-mono">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-emerald-400" /> 6+ 独立在线应用
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-emerald-400" /> 100% 极简免费开放
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-emerald-400" /> 零广告快速响应
          </span>
        </div>

        {/* FROSTED GLASS GET STARTED BUTTON IN BOTTOM LEFT */}
        <div className="absolute bottom-10 left-4 sm:left-10 z-20">
          <a
            href="#folders"
            onClick={(e) => { e.preventDefault(); document.querySelector('#folders')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-8 py-4 rounded-full bg-[#18181c]/10 border border-stone-600/80 text-stone-100 font-semibold text-base transition-all shadow-2xl flex items-center gap-2 group cursor-pointer hover:border-purple-400/80 hover:bg-[#18181c]/40 backdrop-blur-[12px] saturate-[180%]"
          >
            <span>Get Started</span>
            <ArrowUpRight size={18} className="text-purple-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </section>

      {/* THREE GLASS FOLDERS (ALL WITH action="none" PER USER REQUEST) */}
      <section id="folders" className="snap-start snap-always min-h-screen py-16 md:py-24 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col justify-center space-y-12">
        {/* 3 GLASS FOLDERS (action="none") GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center items-end">
          
          {/* FOLDER 1: ACCURATE PHOTO ALBUMS (SX-70 / INSTAX 180 / 35MM FILM) */}
          <GlassFolder
            label="Polaroid & Film Albums"
            meta="3 Accurate Albums"
            tone="dark"
            art="aurora"
            seed={3}
            width={340}
            action="none"
            labelPlacement="bottom-left"
            files={photoFolderFiles}
            onFileSelect={(_, index) => handlePhotoCardSelect(index)}
          />

          {/* FOLDER 2: INTERACTIVE PROJECTS & WEB LINKS (6 ITEMS WITH PAGE NAVIGATION) */}
          <GlassFolder
            label="Projects & Outer Links"
            meta="6 Web Applications"
            tone="dark"
            art="ember"
            seed={11}
            width={340}
            action="none"
            labelPlacement="top-left"
            files={linkFolderFiles}
          />

          {/* FOLDER 3: CONTACT & SOCIAL LINKS (5 ITEMS WITH PAGE NAVIGATION) */}
          <GlassFolder
            label="Contact & Connect"
            meta="Social & Profiles"
            tone="dark"
            art="verdant"
            seed={7}
            width={340}
            action="none"
            labelPlacement="top-right"
            files={contactFolderFiles}
          />

        </div>
      </section>

      {/* PORTFOLIO PROJECTS SHOWCASE */}
      <section id="projects" className="snap-start snap-always min-h-screen py-16 md:py-24 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col justify-center space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-800 pb-6">
          <div className="space-y-2 max-w-[680px]">
            <span className="caption-1 text-stone-400 block uppercase tracking-widest font-mono">Showcase</span>
            <h2 className="heading-3 md:heading-2 text-white font-semibold text-wrap-balance">
              精选 Web 应用与创意工具
            </h2>
            <p className="body-3 text-stone-400 text-wrap-pretty">
              点击下方卡片即可直接跳转体验对应独立线上应用。
            </p>
          </div>
          <span className="caption-3 font-mono text-stone-400">TOTAL: 06 PROJECTS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_PROJECTS.map((project) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="group p-6 bg-[#18181c]/10 border border-stone-700/80 rounded-2xl hover:border-stone-400 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between space-y-6 backdrop-blur-[8px] saturate-[170%]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="caption-4 font-mono px-2.5 py-1 rounded-md bg-[#181818] text-stone-300 border border-stone-700">
                    {project.tag}
                  </span>
                  <ArrowUpRight size={16} className="text-stone-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <div className="space-y-1.5">
                  <span className="caption-1 text-purple-300 font-medium block">{project.category}</span>
                  <h3 className="title-1 text-white font-semibold group-hover:text-purple-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="body-6 text-stone-400 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-mono text-stone-400">
                <span>ONLINE APP</span>
                <span className="px-2 py-0.5 rounded bg-stone-800 text-stone-300">{project.badge}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ ACCORDION SECTION */}
      <section id="faq" className="snap-start snap-always min-h-screen py-16 md:py-24 px-4 sm:px-6 max-w-3xl mx-auto flex flex-col justify-center space-y-12">
        <div className="text-center max-w-[680px] mx-auto space-y-3">
          <span className="caption-1 text-stone-400 block uppercase tracking-widest font-mono">FAQ</span>
          <h2 className="heading-3 md:heading-2 text-white font-semibold text-wrap-balance">
            常见问题与解答
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-[#18181c]/10 border border-stone-700/80 rounded-xl overflow-hidden transition-colors backdrop-blur-[8px] saturate-[170%]"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm text-stone-100 hover:text-white cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle size={16} className="text-purple-300 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-stone-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-xs text-stone-300 leading-relaxed border-t border-stone-800/80">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* MICROSLATS PARAMETERS DRAWER */}
      <AnimatePresence>
        {isSlatsSettingsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSlatsSettingsOpen(false)}
              className="fixed inset-0 z-50 bg-black/30"
            />

            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed top-4 right-4 bottom-4 z-[60] w-88 max-w-[calc(100vw-2rem)] bg-[#18181c]/10 border border-stone-700/80 rounded-3xl p-5 shadow-2xl flex flex-col justify-between text-stone-100 font-sans overflow-hidden"
              style={{
                backdropFilter: 'blur(8px) saturate(170%)',
                WebkitBackdropFilter: 'blur(8px) saturate(170%)'
              }}
            >
              {/* HEADER */}
              <div className="flex items-center justify-between border-b border-stone-700/80 pb-3 shrink-0">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Sliders size={18} className="text-purple-300" />
                  <span>背景设置</span>
                </div>
                <button
                  onClick={() => setIsSlatsSettingsOpen(false)}
                  className="p-1.5 rounded-full text-stone-300 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* BODY SCROLL CONTENT */}
              <div className="space-y-5 pt-4 overflow-y-auto no-scrollbar flex-1 pr-1 text-xs">
                {/* 1. PALETTES */}
                <div className="space-y-2">
                  <span className="flex items-center gap-1.5 font-semibold text-stone-200">
                    <Palette size={14} className="text-purple-300" />
                    色彩主题
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {PALETTES.map((pal) => (
                      <button
                        key={pal.name}
                        onClick={() => {
                          setSlatColor(pal.color);
                          setSlatGlint(pal.glint);
                        }}
                        className={`p-2 rounded-xl border text-[10px] font-medium flex flex-col items-center gap-1 transition-all cursor-pointer ${
                          slatColor === pal.color
                            ? 'border-purple-400 text-white bg-purple-500/20 shadow-md shadow-purple-500/20'
                            : 'border-stone-700 text-stone-300 hover:bg-stone-800'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/40 shadow-inner"
                          style={{ backgroundColor: pal.color }}
                        />
                        <span className="truncate max-w-full">{pal.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. INTERACTIVE TOGGLE */}
                <div className="py-2.5 px-3 rounded-2xl bg-stone-800/80 border border-stone-700/80 flex items-center justify-between">
                  <span className="font-semibold text-stone-200">鼠标推波互动:</span>
                  <button
                    onClick={() => setInteractive(!interactive)}
                    className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold transition-all cursor-pointer ${
                      interactive ? 'bg-purple-600 text-white border border-purple-400 shadow-md' : 'bg-stone-700 text-stone-400 border border-stone-600'
                    }`}
                  >
                    {interactive ? '已开启' : '已关闭'}
                  </button>
                </div>

                {/* 3. SLIDERS */}
                <div className="space-y-3.5 font-mono pt-1">
                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>百叶宽度:</span>
                      <span className="text-purple-300 font-bold">{slatWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={slatWidth}
                      onChange={(e) => setSlatWidth(Number(e.target.value))}
                      className="glass-range-slider cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>百叶高度:</span>
                      <span className="text-purple-300 font-bold">{slatHeight}px</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={30}
                      value={slatHeight}
                      onChange={(e) => setSlatHeight(Number(e.target.value))}
                      className="glass-range-slider cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>间距 (Gap):</span>
                      <span className="text-purple-300 font-bold">{slatGap}px</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={6}
                      step={0.5}
                      value={slatGap}
                      onChange={(e) => setSlatGap(Number(e.target.value))}
                      className="glass-range-slider cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>圆角程度:</span>
                      <span className="text-purple-300 font-bold">{slatRoundness.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={slatRoundness}
                      onChange={(e) => setSlatRoundness(Number(e.target.value))}
                      className="glass-range-slider cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>推力强度:</span>
                      <span className="text-purple-300 font-bold">{cursorStrength.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min={0.2}
                      max={3.0}
                      step={0.1}
                      value={cursorStrength}
                      onChange={(e) => setCursorStrength(Number(e.target.value))}
                      className="glass-range-slider cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>漩涡卷曲:</span>
                      <span className="text-purple-300 font-bold">{swirl.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={1.5}
                      step={0.1}
                      value={swirl}
                      onChange={(e) => setSwirl(Number(e.target.value))}
                      className="glass-range-slider cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>尾迹留存:</span>
                      <span className="text-purple-300 font-bold">{trail.toFixed(1)}s</span>
                    </div>
                    <input
                      type="range"
                      min={0.3}
                      max={4.0}
                      step={0.1}
                      value={trail}
                      onChange={(e) => setTrail(Number(e.target.value))}
                      className="glass-range-slider cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* FOOTER */}
              <div className="pt-3 border-t border-stone-700/80 flex justify-end shrink-0">
                <button
                  onClick={resetSlatsParams}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-xs font-medium text-stone-200 transition-all cursor-pointer shadow-md"
                >
                  <RotateCcw size={14} />
                  <span>重置参数</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* FULLSCREEN FROSTED GLASS FLEXCAROUSEL PHOTO VIEWER (NO BORDERS, MARGINS, TITLES OR CLOSE BUTTONS) */}
      <AnimatePresence>
        {isWaterfallOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={() => setIsWaterfallOpen(false)}
            className="fixed inset-0 z-[100] w-full h-full overflow-hidden bg-[#121216]/80 backdrop-blur-md cursor-pointer will-change-[opacity]"
          >
            <div 
              className="relative w-full h-full overflow-hidden"
              onClick={(e) => {
                e.stopPropagation(); // Prevent backdrop from closing when clicking internal components
                // Clicking on empty areas (the div itself, not the carousel canvas) closes the viewer
                if (e.target === e.currentTarget) {
                  setIsWaterfallOpen(false);
                }
              }}
            >
              {/* TOP-LEFT CLOSE BUTTON */}
              <button
                onClick={() => setIsWaterfallOpen(false)}
                className="absolute top-6 left-6 z-[110] p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all cursor-pointer shadow-xl backdrop-blur-md"
                aria-label="Close Gallery"
              >
                <X size={24} />
              </button>
              <FlexCarousel
                items={carouselItems}
                preset="liquid"
                intro="rise"
                cardHeight={0.35}
                gap={10}
                squeeze={0.2}
                fit="natural"
                focusOnClick
                captions
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SINGLE PHOTO LIGHTBOX POPUP */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setLightboxPhoto(null)}
          >
            <div className="relative max-w-4xl max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setLightboxPhoto(null)}
                className="absolute -top-12 right-0 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
              <img
                src={lightboxPhoto}
                alt="Full preview"
                className="max-h-[85vh] w-auto object-contain rounded-2xl border border-stone-700 shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="snap-start snap-always border-t border-stone-800 py-12 px-4 sm:px-6 bg-[#18181c]/10 backdrop-blur-[8px] saturate-[170%]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-stone-400">
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <a href="https://github.com/1477017264" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Github size={14} />
              <span>GitHub I</span>
            </a>
            <a href="https://github.com/CapyPola" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Github size={14} />
              <span>GitHub II</span>
            </a>
            <a href="https://www.xiaohongshu.com/user/profile/5bf4ddf7b1ead600013fc02d" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Globe size={14} />
              <span>小红书</span>
            </a>
            <a href="https://www.instagram.com/capypola" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Instagram size={14} />
              <span>Instagram</span>
            </a>
          </div>

          <div className="font-mono text-[11px] text-stone-400 text-center md:text-right">
            © {new Date().getFullYear()} CAPYPOLA LAB // EDITORIAL LANDING
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
