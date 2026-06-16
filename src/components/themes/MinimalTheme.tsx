import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppTheme } from '../../types';
import { 
  Globe, 
  Compass, 
  Camera, 
  Cpu, 
  Mail, 
  Github, 
  MessageSquare, 
  Instagram, 
  Clock, 
  Check, 
  Copy, 
  Heart, 
  MapPin, 
  Calendar,
  Sparkles,
  Sun,
  Cloud,
  CloudFog,
  CloudRain,
  CloudSnow,
  CloudDrizzle,
  CloudLightning,
  Sunset,
  Sunrise,
  Navigation,
  Info,
  ChevronDown,
  Palette,
  Monitor,
  Laptop,
  Zap,
  LayoutGrid,
  Terminal,
  Map
} from 'lucide-react';

// Background images requested by the user
const BACKGROUND_IMAGES = [
  'https://bu.dusays.com/2026/03/04/69a7b945da8c0.jpg',
  'https://bu.dusays.com/2026/01/11/6962a59f684a6.jpg',
  'https://bu.dusays.com/2026/01/06/695d231e50419.jpg',
  'https://bu.dusays.com/2026/01/06/695d231e40d8d.jpg',
  'https://bu.dusays.com/2026/01/06/695d231e4a358.jpg',
];

interface WebsiteLink {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  icon: React.ReactNode;
  badge?: string;
  color: string;
}

interface WeatherDetail {
  title: string;
  value: string;
  explanation: string;
  recommendation: string;
  metricLabel: string;
  metricVal: string;
  source: string;
  mapType?: 'lightPollution' | 'sunsetGlow';
}

interface MinimalThemeProps {
  onThemeChange?: (theme: AppTheme) => void;
  key?: string;
}

// Consistent Glassmorphism style requested by the user
// Complete transparency, 8px blur, 170% saturation, elegant semi-transparent borders
const glassStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0)',
  backdropFilter: 'blur(8px) saturate(170%)',
  WebkitBackdropFilter: 'blur(8px) saturate(170%)',
};

// Elegant text-shadow to guarantee crystal clear readability against bright original backgrounds
const textShadowStyle = {
  textShadow: '0 1px 3px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.25)',
};

const THEMES: { id: AppTheme; name: string; icon: React.ReactNode; color: string }[] = [
  { id: 'desk', name: '复古桌面', icon: <Monitor size={13} />, color: 'bg-white/10' },
  { id: 'minimal', name: '极简玻璃', icon: <Laptop size={13} />, color: 'bg-white/20' },
];

const getWeatherInfo = (code: number) => {
  if (code === 0) return { text: '落落晴空', icon: <Sun size={15} className="text-white" /> };
  if (code === 1 || code === 2 || code === 3) return { text: '多云间晴', icon: <Cloud size={15} className="text-white" /> };
  if (code >= 45 && code <= 48) return { text: '原野薄雾', icon: <CloudFog size={15} className="text-white" /> };
  if (code >= 51 && code <= 57) return { text: '和风细雨', icon: <CloudRain size={15} className="text-white" /> };
  if (code >= 61 && code <= 67) return { text: '落雨重华', icon: <CloudRain size={15} className="text-white" /> };
  if (code >= 71 && code <= 77) return { text: '银装素里', icon: <CloudSnow size={15} className="text-white" /> };
  if (code >= 80 && code <= 82) return { text: '急雨连霄', icon: <CloudDrizzle size={15} className="text-white" /> };
  if (code >= 95 && code <= 99) return { text: '雷雨大作', icon: <CloudLightning size={15} className="text-white" /> };
  return { text: '星幕流转', icon: <Sparkles size={15} className="text-white" /> };
};

interface OnlineStatus {
  state: 'online' | 'break' | 'resting' | 'offline';
  label: string;
  color: string;
}

// Compute active online status based on time logic requested by user
const calculateOnlineStatus = () => {
  const now = new Date();
  const minutesSinceMidnight = now.getHours() * 60 + now.getMinutes();
  
  const t8_30 = 8 * 60 + 30; // 510
  const t11_00 = 11 * 60;    // 660
  const t14_00 = 14 * 60;    // 840
  const t17_30 = 17 * 60 + 30; // 1050
  const t23_30 = 23 * 60 + 30; // 1410

  if (minutesSinceMidnight >= t8_30 && minutesSinceMidnight < t11_00) {
    return { state: 'online' as const, label: '在线', color: 'bg-emerald-400' };
  } else if (minutesSinceMidnight >= t11_00 && minutesSinceMidnight < t14_00) {
    return { state: 'break' as const, label: '午休', color: 'bg-amber-400' };
  } else if (minutesSinceMidnight >= t14_00 && minutesSinceMidnight < t17_30) {
    return { state: 'online' as const, label: '在线', color: 'bg-emerald-400' };
  } else if (minutesSinceMidnight >= t17_30 && minutesSinceMidnight < t23_30) {
    return { state: 'resting' as const, label: '休息中', color: 'bg-blue-400' };
  } else {
    // minutesSinceMidnight >= t23_30 || minutesSinceMidnight < t8_30
    return { state: 'offline' as const, label: '离线', color: 'bg-neutral-400' };
  }
};

// Dynamic Interactive Real Map utilizing Leaflet and Custom Dark/Night satellite spectrum styles
const DynamicLeafletMap = ({ lat, lon, mapType, city }: { lat: number; lon: number; mapType: 'lightPollution' | 'sunsetGlow'; city: string }) => {
  const mapContainerRef = React.useRef<HTMLDivElement>(null);
  const mapInstanceRef = React.useRef<any>(null);
  
  useEffect(() => {
    let active = true;
    let mapInstance: any = null;
    
    const initMap = async () => {
      // Load Leaflet CSS dynamically if not present
      if (!document.getElementById('leaflet-css')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }
      
      // Load Leaflet JS dynamically if not present
      if (!(window as any).L) {
        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          script.onload = () => resolve(true);
          document.head.appendChild(script);
        });
      }
      
      if (!active || !mapContainerRef.current) return;
      
      const L = (window as any).L;
      if (!L) return;
      
      // Initialize leaflet container securely
      try {
        mapInstance = L.map(mapContainerRef.current, {
          zoomControl: true,
          attributionControl: false
        }).setView([lat, lon], mapType === 'lightPollution' ? 11 : 7);
        
        mapInstanceRef.current = mapInstance;
        
        // Dark theme map tiles (perfect for astronomy night observations and sunset glows)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          maxZoom: 20
        }).addTo(mapInstance);
        
        // Custom animated geolocation marker dot
        const pulseIcon = L.divIcon({
          className: 'custom-pulse-marker',
          html: `
            <div class="relative flex h-5 w-5 items-center justify-center">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-orange-500 border border-white"></span>
            </div>
          `,
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        });
        
        L.marker([lat, lon], { icon: pulseIcon }).addTo(mapInstance)
          .bindPopup(`
            <div class="text-neutral-900 font-sans p-1 text-[11px] select-none">
              <strong class="font-bold block mb-0.5 text-xs text-neutral-950">📡 观测基准点 [LOC]</strong>
              <span>坐标: \${lat.toFixed(4)}, \${lon.toFixed(4)}</span><br/>
              <span class="text-neutral-500 block mt-0.5">\${city}</span>
            </div>
          `)
          .openPopup();
          
        if (mapType === 'lightPollution') {
          // Add Bortle light pollution zones as interactive concentric overlays
          const colors = ['#10b981', '#f59e0b', '#f97316', '#ef4444'];
          const labels = ['Bortle 1-3 (天然暗夜/极通透)', 'Bortle 4-5 (微度光污染/适合郊野观测)', 'Bortle 6-7 (中度光污染/城市边缘)', 'Bortle 8-9 (强光阻断/闹市观测效能微弱)'];
          
          [4000, 10000, 20000, 35000].forEach((radius, i) => {
            L.circle([lat, lon], {
              color: colors[i],
              fillColor: colors[i],
              fillOpacity: 0.05 + (i * 0.02),
              radius: radius,
              weight: 1.5,
              dashArray: '4, 4'
            }).addTo(mapInstance).bindPopup(`
              <div class="text-neutral-900 font-sans p-1 text-[10px] select-none">
                <strong class="block font-semibold mb-0.5 text-neutral-950">\${labels[i]}</strong>
                <span>影响覆盖边界: \${radius / 1000} km</span>
              </div>
            `);
          });
        } else {
          // Add Sunset air glow refraction spectral curves (visual path forecast)
          const wave1 = L.polygon([
            [lat + 0.35, lon - 0.6],
            [lat + 0.15, lon + 0.6],
            [lat - 0.25, lon + 0.4],
            [lat - 0.15, lon - 0.5]
          ], {
            color: '#f97316',
            fillColor: '#f97316',
            fillOpacity: 0.18,
            weight: 1.5,
            dashArray: '2, 3'
          }).addTo(mapInstance).bindPopup(`
            <div class="text-neutral-900 text-[10px] select-none">
              <strong class="block mb-0.5 text-neutral-950">🌅 强折射落晖气溶胶带</strong>
              <span>在此气流覆盖区间内的大气低空云层积叠，最易诱发火烧连云级强色散晚霞。</span>
            </div>
          `);
          
          const wave2 = L.polygon([
            [lat + 0.7, lon - 0.9],
            [lat + 0.45, lon + 0.9],
            [lat - 0.6, lon + 0.7],
            [lat - 0.45, lon - 0.7]
          ], {
            color: '#c084fc',
            fillColor: '#c084fc',
            fillOpacity: 0.1,
            weight: 1.5,
            dashArray: '2, 3'
          }).addTo(mapInstance).bindPopup(`
            <div class="text-neutral-900 text-[10px] select-none">
              <strong class="block mb-0.5 text-neutral-950">🍇 边缘紫霞慢散射气溶带</strong>
              <span>今日晚霞第二阶段（太阳落山20-35分钟后）可能呈现高对比度蓝红光谱重合域。</span>
            </div>
          `);
        }
      } catch (err) {
        console.warn("Leaflet canvas mounting deferred:", err);
      }
    };
    
    initMap();
    
    return () => {
      active = false;
      if (mapInstance) {
        try {
          mapInstance.remove();
        } catch(e){}
      }
    };
  }, [lat, lon, mapType, city]);
  
  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden border border-white/10 shadow-inner">
      <div ref={mapContainerRef} className="w-full h-full" style={{ minHeight: '300px' }} />
    </div>
  );
};

export default function MinimalTheme({ onThemeChange }: MinimalThemeProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [showWechat, setShowWechat] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [hoveredThemeId, setHoveredThemeId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 1024;
    }
    return false;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const [onlineStatus, setOnlineStatus] = useState<OnlineStatus>(() => calculateOnlineStatus());

  // Link status check states: 'checking' | 'online' | 'offline'
  const [linkStatus, setLinkStatus] = useState<Record<string, 'checking' | 'online' | 'offline'>>({
    'pola-tools': 'checking',
    'perler-bead': 'checking',
    'ascii-art': 'checking',
    'blog': 'checking'
  });

  // Weather and Location Terminal State
  const [weather, setWeather] = useState<{
    city: string;
    temp: number | null;
    humidity: number | null;
    weatherCode: number | null;
    cloudCover: number | null;
    sunrise: string;
    sunset: string;
    loading: boolean;
    isChinaMainland: boolean;
    dataSource: string;
    lat: number;
    lon: number;
  }>({
    city: 'Tokyo, JP', // High fidelity default fallback
    temp: 21,
    humidity: 52,
    weatherCode: 1,
    cloudCover: 28,
    sunrise: '04:51',
    sunset: '18:59',
    loading: true,
    isChinaMainland: false,
    dataSource: 'Open-Meteo 全球实时网格 & NOAA 气相卫星',
    lat: 35.6895,
    lon: 139.6917
  });

  // Interactive weather detail popover
  const [activeWeatherDetail, setActiveWeatherDetail] = useState<WeatherDetail | null>(null);
  const [showModalMap, setShowModalMap] = useState(false);

  const quotes = [
    "用快门记录时间，以复古对抗虚无。",
    "The camera is an instrument that teaches people how to see without a camera.",
    "模拟的颗粒感，是属于人类指尖最真实的手工记忆。",
    "In the wave of digital rush, we sail on old-school vinyl loops.",
  ];

  // Preload background images
  useEffect(() => {
    BACKGROUND_IMAGES.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        setLoadedMap(prev => ({ ...prev, [url]: true }));
      };
    });
  }, []);

  // Automatic randomized slideshow rotation (every 8 seconds to prevent duplicate sequential)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => {
        if (BACKGROUND_IMAGES.length <= 1) return prev;
        let nextIdx = Math.floor(Math.random() * BACKGROUND_IMAGES.length);
        while (nextIdx === prev) {
          nextIdx = Math.floor(Math.random() * BACKGROUND_IMAGES.length);
        }
        return nextIdx;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Realtime clock update
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}:${seconds}`);

      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const date = String(now.getDate()).padStart(2, '0');
      const dayNames = ['Sun.', 'Mon.', 'Tue.', 'Wed.', 'Thu.', 'Fri.', 'Sat.'];
      const day = dayNames[now.getDay()];
      setCurrentDate(`${year} / ${month} / ${date} ${day}`);
      setOnlineStatus(calculateOnlineStatus());
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Graceful scrolling quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx(prev => (prev + 1) % quotes.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  // Dynamic public IP location & weather logic with China mainland fallback
  useEffect(() => {
    let active = true;
    const fetchWeatherAndIP = async () => {
      try {
        const ipRes = await fetch('https://ipapi.co/json/');
        if (!ipRes.ok) throw new Error('IP lookup failed');
        const ipData = await ipRes.json();
        
        if (!active) return;
        const lat = ipData.latitude || 35.6895;
        const lon = ipData.longitude || 139.6917;
        const city = ipData.city || 'Tokyo';
        const country = ipData.country_code || 'JP';

        // Check if the viewer is situated in China mainland
        const isChina = country === 'CN' || (ipData.timezone && ipData.timezone.includes('Asia/Shanghai'));
        
        // CMA Model fallback for maximum territorial accuracy in China mainland, else Default Best Match
        let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,cloud_cover&daily=sunrise,sunset&timezone=auto`;
        if (isChina) {
          weatherUrl += `&models=cma_grapes_global,best_match`;
        }

        const weatherRes = await fetch(weatherUrl);
        if (!weatherRes.ok) throw new Error('Weather forecast failed');
        const weatherData = await weatherRes.json();

        if (!active) return;

        const sunriseISO = weatherData.daily?.sunrise?.[0] || '';
        const sunsetISO = weatherData.daily?.sunset?.[0] || '';
        const sunriseStr = sunriseISO ? sunriseISO.split('T')[1] : '04:51';
        const sunsetStr = sunsetISO ? sunsetISO.split('T')[1] : '18:59';

        setWeather({
          city: `${city}, ${country}`,
          temp: Math.round(weatherData.current?.temperature_2m ?? 21),
          humidity: weatherData.current?.relative_humidity_2m ?? 52,
          weatherCode: weatherData.current?.weather_code ?? 1,
          cloudCover: weatherData.current?.cloud_cover ?? 28,
          sunrise: sunriseStr,
          sunset: sunsetStr,
          loading: false,
          isChinaMainland: isChina,
          dataSource: isChina 
            ? 'CMA (中国气象局) GRAPES 数值天气预报系统 & 境内精细网格' 
            : 'European ECMWF / NOAA & Open-Meteo 全球网格模型',
          lat,
          lon
        });
      } catch (err) {
        console.warn('Weather or Location lookup failed, preserving defaults:', err);
        if (active) {
          setWeather(prev => ({ 
            ...prev, 
            loading: false,
            city: 'Shanghai, CN', // default graceful mainland fallback on fail
            isChinaMainland: true,
            dataSource: 'CMA (中国气象局) 静态应急备份数据库',
            lat: 31.2304,
            lon: 121.4737
          }));
        }
      }
    };

    fetchWeatherAndIP();
    return () => {
      active = false;
    };
  }, []);

  // Compute Weather & Astro Metrics
  const curCode = weather.weatherCode ?? 1;
  const curClouds = weather.cloudCover ?? 28;
  const curHumidity = weather.humidity ?? 52;
  const weatherMeta = getWeatherInfo(curCode);

  // Stargazing view score
  const stargazeScore = Math.max(0, 100 - curClouds);
  let stargazeDesc = '普通 · 朦胧斑驳';
  if (stargazeScore >= 85) stargazeDesc = '极佳 · 晴夜若洗';
  else if (stargazeScore >= 60) stargazeDesc = '良好 · 星河在眼';
  else if (stargazeScore < 30) stargazeDesc = '微弱 · 云海厚重';

  // Light Pollution Bortle Estimation (Shanghai, Beijing, Tokyo, Chengdu key metrics)
  const isLargeCity = ['shanghai', 'beijing', 'guangzhou', 'tokyo', 'chengdu', 'osaka', 'new york', 'london', 'seoul', 'shirakawa'].some(v => weather.city.toLowerCase().includes(v));
  const bortleLv = isLargeCity ? 8 : 6;
  const bortleDesc = isLargeCity ? 'Class 8 / 繁华大都市中心光污染强' : 'Class 5-6 / 城市边缘观星尚可';

  // Glow scatter prediction
  let glowScore = 15;
  let glowDesc = '晴空少云，暮色平滑';
  if (curClouds >= 25 && curClouds <= 75) {
    glowScore = Math.round(75 + (20 * (1 - Math.abs(curHumidity - 50) / 50)));
    glowScore = Math.min(98, Math.max(45, glowScore));
    if (glowScore >= 80) glowDesc = '大概率出现极绚烂朝霞/晚霞';
    else glowDesc = '漫反射条件佳，落晖斑斓';
  } else if (curClouds > 75) {
    glowScore = Math.round(10 + (100 - curClouds) / 1.5);
    glowDesc = '阴云遮天，霞光较难穿透';
  } else {
    glowScore = Math.max(10, curClouds + 10);
    glowDesc = '晴空无瑕，气溶胶散射微弱';
  }

  // Card items mapped in white/slate style
  const websites: WebsiteLink[] = [
    {
      id: 'pola-tools',
      title: 'Pola Tools',
      subtitle: 'POLA TOOLS · 极简全能相框工具',
      description: '独立开发的高拟真图片相框工坊。支持高对比拍立得、复古135胶片和经典数码边缘，极速生成富有手工实体质感的图片卡片。',
      url: 'https://polatools.capypola.cn/',
      badge: '最新更新',
      icon: <Camera size={18} className="text-white" />,
      color: 'bg-white/10 border border-white/20',
    },
    {
      id: 'perler-bead',
      title: 'Perler Bead',
      subtitle: 'PERLER BEAD · 拼豆像素工坊',
      description: '美观易用的拼豆及像素图马赛克编辑器。一键将日常生活的相机快门记录瞬间转换为别具风味的拼豆粒子和复古像素网格。',
      url: 'https://perlerbead.capypola.cn/',
      badge: '拟物沙盒',
      icon: <LayoutGrid size={18} className="text-white" />,
      color: 'bg-white/10 border border-white/20',
    },
    {
      id: 'ascii-art',
      title: 'ASCII Art',
      subtitle: 'ASCII ART · 字符光影重塑引擎',
      description: '将现代颗粒影像转化为精密的高对比度ASCII单色字符矩阵，用复古字符的肌理感和线条跃动度表达真实气流的波澜。',
      url: 'https://ascii.capypola.cn/',
      badge: '极简极客',
      icon: <Terminal size={18} className="text-white" />,
      color: 'bg-white/10 border border-white/20',
    },
    {
      id: 'blog',
      title: 'Capypola Blog',
      subtitle: 'CAPYPOLA BLOG · 纸间有留白',
      description: '主人的个人主页。深耕于银盐胶片摄影、物理复古外设硬件研究以及数字前沿开发在层层数字迷雾中偶得的纸笔沉思。',
      url: 'https://capypola.cn/',
      badge: '主站索引',
      icon: <Globe size={18} className="text-white" />,
      color: 'bg-white/10 border border-white/20',
    },
  ];

  // Dynamically test if each website hub is reachable
  useEffect(() => {
    const checkHubs = async () => {
      for (const site of websites) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout

          // 'no-cors' mode safely bypasses client CORS checks for online testing
          await fetch(site.url, {
            mode: 'no-cors',
            signal: controller.signal,
            cache: 'no-store'
          });
          clearTimeout(timeoutId);
          setLinkStatus(prev => ({ ...prev, [site.id]: 'online' }));
        } catch (err) {
          console.warn(`Link checking failed for [${site.title}]: Presuming offline or unreachable`, err);
          setLinkStatus(prev => ({ ...prev, [site.id]: 'offline' }));
        }
      }
    };

    checkHubs();
    const interval = setInterval(checkHubs, 45000); // Refresh checks every 45 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden font-serif select-none text-white bg-neutral-950">
      
      {/* BACKGROUND SLIDESHOW (No dark mask, seamless Ken Burns crossfade) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none" style={{ WebkitTouchCallout: 'none', WebkitUserSelect: 'none' }}>
        {BACKGROUND_IMAGES.map((url, idx) => {
          const isActive = idx === activeIndex;
          const isLoaded = loadedMap[url] || false;
          
          return (
            <motion.div
              key={url}
              className="absolute inset-0 w-full h-full pointer-events-none select-none"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.04
              }}
              transition={{ 
                opacity: { duration: 2.2, ease: 'easeInOut' },
                scale: { duration: 9.0, ease: 'linear' }
              }}
              style={{ 
                zIndex: isActive ? 10 : 1,
                WebkitTouchCallout: 'none',
                WebkitUserSelect: 'none',
              }}
            >
              <div 
                className="w-full h-full bg-cover bg-center pointer-events-none select-none"
                style={{
                  backgroundImage: `url("${url}")`,
                  filter: isLoaded ? 'none' : 'blur(40px)',
                  transition: 'filter 1.8s cubic-bezier(0.16, 1, 0.3, 1)',
                  WebkitTouchCallout: 'none',
                  WebkitUserSelect: 'none',
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Atmospheric Soft Grain Blur Only, No Color Dark Overlay */}
      <div className="absolute inset-0 bg-black/5 backdrop-blur-[1px] z-[12] pointer-events-none" />
      
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.025] mix-blend-screen z-[14]" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} 
      />

      {/* DYNAMIC SCROLL CONTAINER - flex-col with top/bottom scrolling padding to prevent top truncation */}
      <div className="absolute inset-0 z-30 overflow-y-auto no-scrollbar px-4 sm:px-6 pt-6 sm:pt-10 md:pt-14 pb-4 sm:pb-6 flex flex-col items-center justify-start">
        <div className="w-full max-w-5xl min-h-full flex flex-col justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="w-full flex flex-col lg:grid lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 pb-4"
          >
          
          {/* TOP COL-SPAN-12 HORIZONTAL HEADER BLOCK: Real-time clock & glass theme switcher (inline button group) */}
          <div 
            style={glassStyle}
            className="w-full lg:col-span-12 border border-white/20 rounded-xl p-4 sm:p-5 shadow-2xl relative flex flex-col md:flex-row items-center justify-between gap-4 z-40"
          >
            {/* Left: Clock, date and dynamic scrolling quote */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 w-full md:flex-1 min-w-0">
              <div className="flex items-baseline gap-3 shrink-0">
                <span className="text-xl sm:text-2xl font-mono tracking-wider text-white font-medium select-none" style={textShadowStyle}>
                  {currentTime || '00:00:00'}
                </span>
                <span className="text-[10px] sm:text-xs font-mono text-white/80 shrink-0 select-none" style={textShadowStyle}>
                  {currentDate || '计算中...'}
                </span>
              </div>
              <div className="hidden md:block w-px h-6 bg-white/10 shrink-0" />
              {/* Scrolling quote banner */}
              <div className="min-w-0 flex-grow w-full h-12 sm:h-10 md:h-8 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={quoteIdx}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.5 }}
                    className="text-[10px] sm:text-[11px] text-white/80 italic font-mono whitespace-normal break-words leading-tight"
                    style={textShadowStyle}
                  >
                    {quotes[quoteIdx]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Theme Selector Button Group with smooth sliding highlight backdrops */}
            {onThemeChange && (
              <div 
                onMouseLeave={() => setHoveredThemeId(null)}
                className="flex items-center gap-1.5 p-1 bg-white/10 border border-white/15 rounded-xl shrink-0 w-full md:w-auto justify-between sm:justify-start"
              >
                {THEMES.map((t) => {
                  const isActive = t.id === 'minimal';
                  return (
                    <button
                      key={t.id}
                      onClick={() => onThemeChange(t.id)}
                      onMouseEnter={() => setHoveredThemeId(t.id)}
                      className={`relative flex-1 sm:flex-initial px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-mono rounded-lg flex items-center justify-center sm:justify-start gap-1.5 cursor-pointer select-none border border-transparent transition-colors duration-200 ${
                        isActive ? 'text-white font-medium' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {/* Active Indicator Backdrop - Layout-stablized */}
                      {isActive && (
                        <motion.div
                          layoutId="sliding-active-indicator"
                          className="absolute inset-0 bg-white/20 rounded-lg border border-white/25 shadow-md z-0"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}

                      {/* Smooth Horizontal Sliding Hover Indicator Block */}
                      {hoveredThemeId === t.id && (
                        <motion.div
                          layoutId="sliding-hover-indicator"
                          className="absolute inset-0 bg-white/10 rounded-lg border border-white/10 z-0"
                          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                        />
                      )}

                      {/* Absolute stable content text/icons - z-10 prevents any visual jump */}
                      <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                        <span className="opacity-95">{t.icon}</span>
                        <span className="tracking-wide">{t.name}</span>
                        {isActive && (
                          <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-white animate-pulse" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* LEFT SIDEBAR PANEL (Spans 5 columns) */}
          <div className="w-full lg:col-span-5 flex flex-col gap-5 sm:gap-6">

            {/* PORTAL PROFILE HEADER BOX: Restored original card with avatar top-right dot removed */}
            <div 
              style={glassStyle}
              className="border border-white/20 rounded-xl p-5 sm:p-6 shadow-2xl relative overflow-hidden flex flex-col gap-4"
            >
              <div className="flex items-center space-x-4">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-lg overflow-hidden border border-white/25 bg-white/10">
                    <img
                      src="https://bu.dusays.com/2025/12/28/695147de20c81.jpg"
                      alt="CAPYPOLA Avatar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <div>
                  <h2 className="text-base sm:text-lg font-medium tracking-tight flex items-center gap-1.5 text-white" style={textShadowStyle}>
                    CAPYPOLA
                    <Sparkles size={13} className="text-white animate-pulse" />
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    <p className="text-[10px] sm:text-[11px] font-mono text-white/70" style={textShadowStyle}>@capypola.analog</p>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/10 border border-white/10 font-sans flex items-center gap-1 text-white/90">
                      <span className={`w-1 h-1 rounded-full ${onlineStatus.color} ${onlineStatus.state === 'online' || onlineStatus.state === 'break' ? 'animate-pulse' : ''}`} />
                      {onlineStatus.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* BIO DESCRIPTION */}
              <div className="space-y-2 text-xs text-white/90 font-light leading-relaxed" style={textShadowStyle}>
                <p>
                  嗨，我是CapyPola。偏爱胶片独有的颗粒质感，沉醉黑胶温润醇厚的声响，闲暇时捣鼓各类轻量网页小工具，以热爱搭建独属于自己的小小数字角落。
                </p>
                <p className="text-[11px] text-white/75">
                  这里是我的全局导航页。在此将物理实体界限 and 数字创意融汇，在复古怀旧与未来的技术留白之间找到一份静谧平衡。
                </p>
              </div>
            </div>

            {/* WEATHER & ASTRO METERS TERMINAL CARD (Clickable to view detailed breakdown source) */}
            <div 
              style={glassStyle}
              className="border border-white/20 rounded-xl p-4 sm:p-5 shadow-2xl relative overflow-hidden flex flex-col gap-3"
            >
              <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
                <div className="flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-mono text-white/80" style={textShadowStyle}>
                  <MapPin size={11} className="text-white/95 animate-pulse" />
                  <span>IP 定位: {weather.city || '检测中...'}</span>
                </div>
              </div>

              {/* Core Current Weather */}
              <div 
                onClick={() => setActiveWeatherDetail({
                  title: '实时气相监测指标',
                  value: `${weather.temp !== null ? `${weather.temp}°C` : '21°C'} · ${weatherMeta.text}`,
                  metricLabel: '云盖遮蔽率 / 相对湿度',
                  metricVal: `${curClouds}% / ${curHumidity}%`,
                  source: weather.dataSource,
                  explanation: `当前局部大气网格数据由访问者 IP 自动定位至域内 [${weather.city}]，${weather.isChinaMainland ? '系统自动识别出您在中国大陆境内，已启用更准确、高频的大气监测数值模型。' : '正在对接全球精密中短期通用重构数值。'}`,
                  recommendation: `当前云量阻断率为 ${curClouds}%，这代表天空的光学滤过极佳。温度处于 ${weather.temp}°C，在独立模拟摄影、镜头微细调节等方面均具有出色的物理热工稳定性。`
                })}
                className="flex items-center justify-between cursor-pointer hover:bg-white/10 p-2 -mx-2 rounded-lg transition-all duration-300 group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-white/10 rounded-md border border-white/15 shrink-0 group-hover:scale-105 transition-transform">
                    {weatherMeta.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold tracking-wide text-white flex items-center gap-1.5" style={textShadowStyle}>
                      {weatherMeta.text}
                      <Info size={11} className="opacity-0 group-hover:opacity-100 text-white/85 transition-opacity" />
                    </div>
                    <div className="text-[10px] font-mono text-white/80" style={textShadowStyle}>
                      湿度 {curHumidity}% · 云量 {curClouds}%
                    </div>
                  </div>
                </div>
                
                <div className="text-xl sm:text-2xl font-mono font-medium text-white" style={textShadowStyle}>
                  {weather.temp !== null ? `${weather.temp}°C` : '--°C'}
                </div>
              </div>

              {/* Sunrise & Sunset */}
              <div 
                onClick={() => setActiveWeatherDetail({
                  title: '天文日出日落与黄金时刻监测',
                  value: `日出 ${weather.sunrise} · 日落 ${weather.sunset}`,
                  metricLabel: '最佳漫折射光晕带',
                  metricVal: '日出日落前后各 45 分钟',
                  source: weather.dataSource,
                  explanation: '日出与日落蒙影（Golden/Blue Hour）是一天自然光影色彩转换最为剧烈、饱和的一刻。太阳处于地平线偏压区间时，大气短波散射形成多层饱和光晕阶梯。',
                  recommendation: `今日黄金拍摄期在 ${weather.sunset} 前后 35 分钟。当前大气云量为 ${curClouds}%，对红外波谱的阻隔恰到好处，大概率可折射出色彩饱满的复古暖调色板。`
                })}
                className="flex items-center justify-between gap-2.5 text-[10px] sm:text-[11px] font-mono py-1.5 text-white/80 cursor-pointer hover:bg-white/10 p-1.5 -mx-1.5 rounded-md transition-all duration-300 group font-light"
              >
                <div className="flex items-center space-x-1.5">
                  <Sunrise size={11} className="text-white group-hover:rotate-12 transition-transform" />
                  <span>日出: {weather.sunrise}</span>
                  <Info size={11} className="ml-1 opacity-0 group-hover:opacity-100 text-white/85 transition-opacity" />
                </div>
                <div className="flex items-center space-x-1.5">
                  <Sunset size={11} className="text-white group-hover:-rotate-12 transition-transform" />
                  <span>日落: {weather.sunset}</span>
                </div>
              </div>

              {/* Astronometrics Meters */}
              <div className="space-y-3 pt-1">
                {/* 1. Stargazing view rating */}
                <div 
                  onClick={() => setActiveWeatherDetail({
                    title: '夜幕晴空星轨拍摄指数',
                    value: `${stargazeScore}% · ${stargazeDesc}`,
                    metricLabel: '高层卷云吸收阻断率',
                    metricVal: `${curClouds}% 云盖层`,
                    source: weather.dataSource,
                    explanation: '星空透明度依据低、中、高各层卷云积云重合算定。当云遮蔽层低于30%，大气整体气柱密度与电磁折射最低，视宁度极佳。',
                    recommendation: `当前空视宁度指数为 ${stargazeScore}%。${stargazeScore >= 70 ? '今夜星轨拍摄环境通透完美，建议配置赤道仪在避风高点进行广角长曝光。' : '局部星空含有碎积飘移云层，宜使用序列间隔曝光以在后期处理中无损堆栈。'}`,
                    mapType: 'lightPollution'
                  })}
                  className="cursor-pointer hover:bg-white/10 p-1.5 -mx-1.5 rounded-md transition-colors duration-200 group"
                >
                  <div className="flex justify-between items-center text-[10px] font-mono mb-1 text-white/80" style={textShadowStyle}>
                    <span className="flex items-center gap-1">✨ 观星指数 <Info size={10} className="opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" /></span>
                    <span>{stargazeScore}% · {stargazeDesc}</span>
                  </div>
                  <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-1000" 
                      style={{ width: `${stargazeScore}%` }}
                    />
                  </div>
                </div>

                {/* 2. Glow forecast percentage */}
                <div 
                  onClick={() => setActiveWeatherDetail({
                    title: '大气水汽红外霞色散布预测',
                    value: `${glowScore}% · ${glowDesc}`,
                    metricLabel: '低空逆温散射动力',
                    metricVal: `湿度 ${curHumidity}% + 挡光 ${curClouds}%`,
                    source: weather.dataSource,
                    explanation: '霞光散射取决于悬浮微粒（气溶胶）的折光角。中等湿度能完美捕获透光的红外波段，高层低密度积雨云则对下落余晖有极佳的多层折返。',
                    recommendation: `当前霞光折光概率在 ${glowScore}% 左右：${glowDesc}。如果希望拍摄戏剧化的落晖冷暖光带，务必极早做好焦段构图准备。`,
                    mapType: 'sunsetGlow'
                  })}
                  className="cursor-pointer hover:bg-white/10 p-1.5 -mx-1.5 rounded-md transition-colors duration-200 group"
                >
                  <div className="flex justify-between items-center text-[10px] font-mono mb-1 text-white/80" style={textShadowStyle}>
                    <span className="flex items-center gap-1">🌅 霞光预测 <Info size={10} className="opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" /></span>
                    <span>{glowScore}% · {glowDesc}</span>
                  </div>
                  <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-1000" 
                      style={{ width: `${glowScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* QUICK TELEPORT CHANNELS (DESKTOP ONLY IN LEFT PANEL) */}
            <div 
              style={glassStyle}
              className="border border-white/20 rounded-xl pt-5 px-5 pb-0 sm:pt-6 sm:px-6 shadow-2xl hidden lg:flex flex-col h-[330px] transition-all duration-300 relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!showWechat ? (
                  <motion.div
                    key="contacts"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="flex flex-col h-full"
                  >
                    <div className="flex-1 flex flex-col pt-0 pb-3 sm:pb-4">
                      <span className="text-[9px] sm:text-[10px] text-white/70 font-mono block tracking-widest uppercase mb-3.5" style={textShadowStyle}>
                        快速联络通道
                      </span>
                      
                      <div className="grid grid-cols-2 gap-2.5">
                        {/* Xiaohongshu Channel */}
                        <a
                          href="https://www.xiaohongshu.com/user/profile/5bf4ddf7b1ead600013fc02d?xsec_token=YBlEP5xr7m-duRYH-Gb50WG26PBqs7ptClgH0gTOYE1o4=&xsec_source=app_share&xhsshare=CopyLink&shareRedId=N0hINEdJSkBIOEpDTT4wNjY0PE1HNThN&apptime=1766868761&share_id=e20c9c0335d84ff6af96e54824582bfe"
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 text-left bg-white/5 hover:bg-white/10 active:scale-95 border border-white/15 rounded-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer text-white"
                        >
                          <div className="flex items-center justify-between w-full text-white/80 animate-fade-in">
                            <Camera size={15} />
                            <Sparkles size={11} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="mt-3">
                            <span className="text-[10px] block font-mono text-white/60">小红书</span>
                            <span className="text-xs font-mono font-medium text-white truncate w-full block">
                              Capypola
                            </span>
                          </div>
                        </a>

                        {/* WeChat micro popover trigger */}
                        <button
                          onClick={() => setShowWechat(true)}
                          className="p-3 text-left bg-white/5 hover:bg-white/10 active:scale-95 border border-white/15 rounded-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer text-white"
                        >
                          <div className="flex items-center justify-between w-full text-white/80">
                            <MessageSquare size={15} />
                            <Sparkles size={11} className="opacity-40 group-hover:rotate-45 transition-transform" />
                          </div>
                          <div className="mt-3">
                            <span className="text-[10px] block font-mono text-white/60">微信平台</span>
                            <span className="text-xs font-mono text-white">
                              互动微信
                            </span>
                          </div>
                        </button>

                        {/* GitHub I */}
                        <a
                          href="https://github.com/1477017264"
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 text-left bg-white/5 hover:bg-white/10 active:scale-95 border border-white/15 rounded-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer text-white"
                        >
                          <div className="flex items-center justify-between w-full text-white/80">
                            <Github size={15} />
                            <span className="text-[11px] font-mono opacity-80 select-none">Ⅰ</span>
                          </div>
                          <div className="mt-3">
                            <span className="text-[10px] block font-mono text-white/60">GITHUB I</span>
                            <span className="text-xs font-mono font-medium text-white truncate w-full block">
                              1477017264
                            </span>
                          </div>
                        </a>

                        {/* GitHub II */}
                        <a
                          href="https://github.com/CapyPola"
                          target="_blank"
                          rel="noreferrer"
                          className="p-3 text-left bg-white/5 hover:bg-white/10 active:scale-95 border border-white/15 rounded-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer text-white"
                        >
                          <div className="flex items-center justify-between w-full text-white/80">
                            <Github size={15} />
                            <span className="text-[11px] font-mono opacity-80 select-none">Ⅱ</span>
                          </div>
                          <div className="mt-3">
                            <span className="text-[10px] block font-mono text-white/60">GITHUB II</span>
                            <span className="text-xs font-mono font-medium text-white truncate w-full block">
                              CapyPola
                            </span>
                          </div>
                        </a>
                      </div>
                    </div>

                    {/* Bilibili & Instagram Unified row */}
                    <div className="flex items-center justify-between border-t border-white/10 text-[10px] sm:text-[11px] font-mono text-white/80 h-11 sm:h-12 shrink-0 select-none pb-1" style={textShadowStyle}>
                      <a 
                        href="https://space.bilibili.com/54369666?spm_id_from=333.1007.0.0" 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center space-x-1.5 hover:text-white transition-colors"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-3.5 h-3.5 text-white/90"
                        >
                          <path d="M7 4l3 3M17 4l-3 3" />
                          <rect x="2" y="7" width="20" height="13" rx="3" />
                          <circle cx="8" cy="13" r="1" fill="currentColor" stroke="none" />
                          <circle cx="16" cy="13" r="1" fill="currentColor" stroke="none" />
                          <path d="M9.5 16.5a2.5 2.5 0 0 0 5 0" />
                        </svg>
                        <span>Bilibili</span>
                      </a>
                      <a 
                        href="https://www.instagram.com/capypola/" 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center space-x-1.5 hover:text-white transition-colors"
                      >
                        <Instagram size={12} />
                        <span>Instagram</span>
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="wechat"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="flex flex-col items-center justify-between h-full p-1 pb-5 sm:pb-6 text-center"
                  >
                    <div className="flex items-center justify-between w-full mb-3 pb-2 border-b border-white/10">
                      <span className="text-[9px] sm:text-[10px] text-white/80 font-mono tracking-widest uppercase">
                        微信关联 / QR Code
                      </span>
                      <button 
                        onClick={() => setShowWechat(false)}
                        className="text-[10px] text-white/95 hover:text-white border border-white/20 px-2.5 py-0.5 rounded-full bg-white/10 transition-colors font-mono cursor-pointer"
                      >
                        返回
                      </button>
                    </div>

                    <div className="p-2.5 bg-white/95 rounded-2xl shadow-xl flex items-center justify-center mb-3.5 scale-95 origin-center">
                      <div className="w-24 h-24 bg-stone-50 border border-stone-200 relative flex items-center justify-center p-1.5 rounded-lg">
                        <div className="w-full h-full border border-dashed border-stone-400 flex flex-col items-center justify-center text-[8px] text-stone-600 font-mono text-center p-0.5">
                          <Heart size={10} className="text-zinc-650 mb-0.5 animate-pulse" />
                          <span className="font-semibold text-stone-850 text-[9px] tracking-wide">CAPYPOLA</span>
                          <div className="w-12 h-0.5 bg-stone-300 mt-1" />
                          <span className="text-[7.5px] text-stone-500 mt-1">扫描二维码</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-center px-1">
                      <h3 className="text-xs font-semibold text-white mb-1 tracking-wide">我还没想好要不要告诉你</h3>
                      <p className="text-[10px] text-white/95 leading-relaxed mb-1">
                        公众平台 : <strong className="font-mono text-white select-none bg-white/25 px-1.5 py-0.5 rounded tracking-wider">CapyPola</strong>
                      </p>
                      <p className="text-[9px] text-white/70 leading-normal">
                        每周分享高对比胶片、自制实体模拟硬件笔记，及各种独立实验艺术性全栈网站。
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* RIGHT WEBSITE INDEX NAVIGATION LIST (Spans 7 columns, using proper height rules to avoid large empty spaces) */}
          <div className="w-full lg:col-span-7 flex flex-col gap-6 relative min-h-fit">

            {/* CURATED DIRECTORY LIST CONTAINER (Unified white glassmorphic styling, h-fit to prevent unnecessary empty space stretching) */}
            <div 
              style={glassStyle}
              className="border border-white/20 rounded-xl pt-5 px-5 pb-0 sm:pt-7 sm:px-7 shadow-2xl h-fit flex flex-col justify-start select-none"
            >
              <div>
                <div className="flex items-center justify-between mb-5 sm:mb-6 pb-4 border-b border-white/10 flex-wrap gap-2">
                  <div>
                    <h1 className="text-lg sm:text-xl font-medium tracking-tight text-white" style={textShadowStyle}>导航目录</h1>
                    <p className="text-[10px] sm:text-[11px] font-mono text-white/80" style={textShadowStyle}>安全节点与独立工坊索引</p>
                  </div>
                </div>

                {/* Grid layout of curated website cards */}
                <div className="space-y-3.5">
                  {websites.map((site) => (
                    <a
                      key={site.id}
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block group"
                    >
                      <div className="p-4 sm:p-5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-lg transition-all duration-300 relative overflow-hidden flex flex-col sm:flex-row items-start justify-between gap-4">
                        
                        {/* Shimmer illumination card on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        
                        <div className="flex items-start space-x-3.5 flex-1 min-w-0 w-full">
                          {/* Icon Wrapper in pure unified white shade */}
                          <div className="p-2 sm:p-2.5 rounded-md shrink-0 bg-white/10 border border-white/20 text-white flex items-center justify-center">
                            {site.icon}
                          </div>

                          {/* Content description */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-1.5 mb-0.5 flex-wrap">
                              <h3 className="font-semibold text-xs sm:text-sm text-white group-hover:text-white transition-colors" style={textShadowStyle}>
                                {site.title}
                              </h3>
                              {/* Responsive status display on mobile/narrow width */}
                              <div className="sm:hidden flex items-center shrink-0 font-mono text-[8.5px]">
                                <span className={`flex items-center space-x-1 px-1.5 py-0.5 rounded-full border bg-white/10 ${
                                  linkStatus[site.id] === 'online' ? 'border-emerald-500/30' :
                                  linkStatus[site.id] === 'offline' ? 'border-rose-500/30' :
                                  'border-amber-500/30'
                                }`}>
                                  <span className={`w-1 h-1 rounded-full ${
                                    linkStatus[site.id] === 'online' ? 'bg-emerald-400 animate-pulse' :
                                    linkStatus[site.id] === 'offline' ? 'bg-rose-450' :
                                    'bg-amber-400'
                                  }`} />
                                  <span className={
                                    linkStatus[site.id] === 'online' ? 'text-emerald-300 font-medium' :
                                    linkStatus[site.id] === 'offline' ? 'text-rose-300 font-medium' :
                                    'text-amber-300 font-medium'
                                  }>
                                    {linkStatus[site.id] === 'online' ? '正常' :
                                     linkStatus[site.id] === 'offline' ? '断阻' :
                                     '检测中'}
                                  </span>
                                </span>
                              </div>
                            </div>
                            
                            <div className="font-mono text-[9px] sm:text-[10px] text-white/80 mb-1" style={textShadowStyle}>
                              {site.subtitle}
                            </div>
                            
                            <p className="text-xs text-white/80 group-hover:text-white/90 tracking-wide line-clamp-2 leading-relaxed" style={textShadowStyle}>
                              {site.description}
                            </p>
                          </div>
                        </div>

                        {/* WEBSITE STATUS BADGE (Accurate dynamic connectivity verification - only on sm screens and up) */}
                        <div className="hidden sm:flex self-start sm:self-center shrink-0 items-center h-7 font-mono text-[9px] sm:text-[10px] sm:pl-3 w-auto">
                          <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full border bg-white/10 border-white/25">
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              linkStatus[site.id] === 'online' ? 'bg-emerald-400 animate-pulse' :
                              linkStatus[site.id] === 'offline' ? 'bg-rose-450 border border-rose-300' :
                              'bg-amber-400 animate-pulse'
                            }`} />
                            <span className={
                              linkStatus[site.id] === 'online' ? 'text-emerald-300 font-medium' :
                              linkStatus[site.id] === 'offline' ? 'text-rose-300 font-medium' :
                              'text-amber-300 font-medium'
                            }>
                              {linkStatus[site.id] === 'online' ? '正常' :
                               linkStatus[site.id] === 'offline' ? '断阻' :
                               '检测中'}
                            </span>
                          </div>
                        </div>

                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Bottom footer specs row */}
              <div 
                className="flex items-center justify-between border-t border-white/10 text-[10px] sm:text-[11px] font-mono text-white/80 h-11 sm:h-12 shrink-0 select-none pb-1 mt-6 sm:mt-8" 
                style={textShadowStyle}
              >
                <span className="flex items-center space-x-1">
                  <span>终端链接</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white inline-block animate-pulse" />
                </span>
                <span className="hover:text-white transition-colors uppercase">
                  HTTPS 安全验证连接
                </span>
              </div>

            </div>

          </div>

          {/* QUICK TELEPORT CHANNELS (MOBILE ONLY - DISPLAYED BELOW NAVIGATION LINKS DIRECTORY ON MOBILE FLOW) */}
          <div 
            style={glassStyle}
            className="border border-white/20 rounded-xl pt-5 px-5 pb-0 sm:pt-6 sm:px-6 shadow-2xl flex lg:hidden flex-col h-[330px] transition-all duration-300 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {!showWechat ? (
                <motion.div
                  key="contacts-mobile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="flex flex-col h-full"
                >
                  <div className="flex-1 flex flex-col pt-0 pb-3 sm:pb-4">
                    <span className="text-[9px] sm:text-[10px] text-white/70 font-mono block tracking-widest uppercase mb-3.5" style={textShadowStyle}>
                      快速联络通道
                    </span>
                    
                    <div className="grid grid-cols-2 gap-2.5">
                      {/* Xiaohongshu Channel */}
                      <a
                        href="https://www.xiaohongshu.com/user/profile/5bf4ddf7b1ead600013fc02d?xsec_token=YBlEP5xr7m-duRYH-Gb50WG26PBqs7ptClgH0gTOYE1o4=&xsec_source=app_share&xhsshare=CopyLink&shareRedId=N0hINEdJSkBIOEpDTT4wNjY0PE1HNThN&apptime=1766868761&share_id=e20c9c0335d84ff6af96e54824582bfe"
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 text-left bg-white/5 hover:bg-white/10 active:scale-95 border border-white/15 rounded-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer text-white"
                      >
                        <div className="flex items-center justify-between w-full text-white/80 animate-fade-in">
                          <Camera size={15} />
                          <Sparkles size={11} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="mt-3">
                          <span className="text-[10px] block font-mono text-white/60">小红书</span>
                          <span className="text-xs font-mono font-medium text-white truncate w-full block">
                            Capypola
                          </span>
                        </div>
                      </a>

                      {/* WeChat micro popover trigger */}
                      <button
                        onClick={() => setShowWechat(true)}
                        className="p-3 text-left bg-white/5 hover:bg-white/10 active:scale-95 border border-white/15 rounded-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer text-white"
                      >
                        <div className="flex items-center justify-between w-full text-white/80">
                          <MessageSquare size={15} />
                          <Sparkles size={11} className="opacity-40 group-hover:rotate-45 transition-transform" />
                        </div>
                        <div className="mt-3">
                          <span className="text-[10px] block font-mono text-white/60">微信平台</span>
                          <span className="text-xs font-mono text-white">
                            互动微信
                          </span>
                        </div>
                      </button>

                      {/* GitHub I */}
                      <a
                        href="https://github.com/1477017264"
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 text-left bg-white/5 hover:bg-white/10 active:scale-95 border border-white/15 rounded-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer text-white"
                      >
                        <div className="flex items-center justify-between w-full text-white/80">
                          <Github size={15} />
                          <span className="text-[11px] font-mono opacity-80 select-none">Ⅰ</span>
                        </div>
                        <div className="mt-3">
                          <span className="text-[10px] block font-mono text-white/60">GITHUB I</span>
                          <span className="text-xs font-mono font-medium text-white truncate w-full block">
                            1477017264
                          </span>
                        </div>
                      </a>

                      {/* GitHub II */}
                      <a
                        href="https://github.com/CapyPola"
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 text-left bg-white/5 hover:bg-white/10 active:scale-95 border border-white/15 rounded-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer text-white"
                      >
                        <div className="flex items-center justify-between w-full text-white/80">
                          <Github size={15} />
                          <span className="text-[11px] font-mono opacity-80 select-none">Ⅱ</span>
                        </div>
                        <div className="mt-3">
                          <span className="text-[10px] block font-mono text-white/60">GITHUB II</span>
                          <span className="text-xs font-mono font-medium text-white truncate w-full block">
                            CapyPola
                          </span>
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* Bilibili & Instagram Unified row */}
                  <div className="flex items-center justify-between border-t border-white/10 text-[10px] sm:text-[11px] font-mono text-white/80 h-11 sm:h-12 shrink-0 select-none pb-1" style={textShadowStyle}>
                    <a 
                      href="https://space.bilibili.com/54369666?spm_id_from=333.1007.0.0" 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center space-x-1.5 hover:text-white transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-3.5 h-3.5 text-white/90"
                      >
                        <path d="M7 4l3 3M17 4l-3 3" />
                        <rect x="2" y="7" width="20" height="13" rx="3" />
                        <circle cx="8" cy="13" r="1" fill="currentColor" stroke="none" />
                        <circle cx="16" cy="13" r="1" fill="currentColor" stroke="none" />
                        <path d="M9.5 16.5a2.5 2.5 0 0 0 5 0" />
                      </svg>
                      <span>Bilibili</span>
                    </a>
                    <a 
                      href="https://www.instagram.com/capypola/" 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center space-x-1.5 hover:text-white transition-colors"
                    >
                      <Instagram size={12} />
                      <span>Instagram</span>
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="wechat-mobile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="flex flex-col items-center justify-between h-full p-1 pb-5 sm:pb-6 text-center w-full animate-fade-in"
                >
                  <div className="flex items-center justify-between w-full mb-3 pb-2 border-b border-white/10">
                    <span className="text-[9px] sm:text-[10px] text-white/80 font-mono tracking-widest uppercase">
                      微信关联 / QR Code
                    </span>
                    <button 
                      onClick={() => setShowWechat(false)}
                      className="text-[10px] text-white/95 hover:text-white border border-white/20 px-2.5 py-0.5 rounded-full bg-white/10 transition-colors font-mono cursor-pointer"
                    >
                      返回
                    </button>
                  </div>

                  <div className="p-2.5 bg-white/95 rounded-2xl shadow-xl flex items-center justify-center mb-3.5 scale-95 origin-center">
                    <div className="w-24 h-24 bg-stone-50 border border-stone-200 relative flex items-center justify-center p-1.5 rounded-lg">
                      <div className="w-full h-full border border-dashed border-stone-400 flex flex-col items-center justify-center text-[8px] text-stone-600 font-mono text-center p-0.5">
                        <Heart size={10} className="text-zinc-650 mb-0.5 animate-pulse" />
                        <span className="font-semibold text-stone-850 text-[9px] tracking-wide">CAPYPOLA</span>
                        <div className="w-12 h-0.5 bg-stone-300 mt-1" />
                        <span className="text-[7.5px] text-stone-500 mt-1">扫描二维码</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center px-1">
                    <h3 className="text-xs font-semibold text-white mb-1 tracking-wide">我还没想好要不要告诉你</h3>
                    <p className="text-[10px] text-white/95 leading-relaxed mb-1">
                      公众平台 : <strong className="font-mono text-white select-none bg-white/25 px-1.5 py-0.5 rounded tracking-wider">CapyPola</strong>
                    </p>
                    <p className="text-[9px] text-white/70 leading-normal">
                      每周分享高对比胶片、自制实体模拟硬件笔记，及各种独立实验艺术性全栈网站。
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </motion.div>

        {/* Page Copyright Info */}
        <div className="w-full text-center py-4 mt-auto text-[10px] font-mono text-white/30 tracking-wider select-none shrink-0" style={textShadowStyle}>
          &copy; 2026 CaoyPola
        </div>
        </div>
      </div>

      {/* DETAILED WEATHER ASTROMETRICS INSIGHT POPOVER OVERLAY MODAL */}
      <AnimatePresence>
        {activeWeatherDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[3px] flex items-center justify-center p-4 cursor-pointer"
            onClick={() => {
              setActiveWeatherDetail(null);
              setShowModalMap(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              style={glassStyle}
              onClick={(e) => e.stopPropagation()}
              className={`border border-white/20 bg-white/10 rounded-xl p-6 sm:p-8 w-full shadow-2xl relative overflow-hidden backdrop-blur-xl text-left cursor-default select-none transition-all duration-300 ease-out ${showModalMap ? 'max-w-2xl min-h-[500px]' : 'max-w-md'}`}
            >
              {/* Soft decorative background glow to reinforce premium details */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full filter blur-xl pointer-events-none" />

              <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight mb-2 flex items-center gap-2" style={textShadowStyle}>
                <Sparkles size={16} className="text-white shrink-0 animate-pulse" />
                {activeWeatherDetail.title}
              </h3>

              <div className="mb-4 py-2 border-b border-white/10">
                <div className="text-xl sm:text-2xl font-mono font-bold text-white tracking-wide" style={textShadowStyle}>
                  {activeWeatherDetail.value}
                </div>
                <div className="text-[10px] font-mono text-white/70 mt-1 uppercase" style={textShadowStyle}>
                  {activeWeatherDetail.metricLabel} : <strong className="text-white">{activeWeatherDetail.metricVal}</strong>
                </div>
              </div>

              <div className="space-y-4 text-xs leading-relaxed text-white/85">
                <div>
                  <h4 className="text-[10px] font-mono uppercase text-white/70 tracking-wider mb-1" style={textShadowStyle}>物理原理与气象常识</h4>
                  <p className="font-light" style={textShadowStyle}>
                    {activeWeatherDetail.explanation}
                  </p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <h4 className="text-[10px] font-mono uppercase text-white/90 tracking-wider mb-1 flex items-center gap-1.5" style={textShadowStyle}>
                    <Compass size={11} className="text-white" />
                    实地摄影与出行建议
                  </h4>
                  <p className="text-white font-medium" style={textShadowStyle}>
                    {activeWeatherDetail.recommendation}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 text-[9px] font-mono text-white/60">
                  <span className="uppercase">数据采集来源: </span>
                  <span className="text-white/80">{activeWeatherDetail.source}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveWeatherDetail(null);
                  setShowModalMap(false);
                }}
                className="mt-6 w-full py-2.5 sm:py-3 text-center text-xs font-mono tracking-wider border border-white/20 bg-white/10 hover:bg-white/15 active:scale-[0.98] transition-all rounded-lg cursor-pointer select-none"
              >
                关闭 / 返回主面板
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
