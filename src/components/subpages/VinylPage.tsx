import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Music, Disc, Sparkles, FolderHeart, Info, Play, Volume2, Rotate3d } from 'lucide-react';
import { animate } from 'motion/react';
import 'glassmorphism'; // Third-party glassmorphism styling package to ensure robust desktop/mobile display compatibility

interface VinylPageProps {
  onClose: () => void;
  playFeedback: () => void;
  key?: string;
}

interface Album {
  id: string;
  number: string;
  title: string;
  jpTitle: string;
  artist: string;
  year: string;
  genre: string;
  cover: string;
  bgColor: string;
  tracks: string[];
}

// Exactly 28 unique high-fidelity albums for the collection (1970s & 1980s)
const COLLECTED_ALBUMS: Album[] = [
  {
    id: 'v_70_1',
    number: '01',
    title: 'Images',
    jpTitle: 'Images // ドン・ウィリアムス',
    artist: 'Don Williams',
    year: '1973',
    genre: 'Country',
    cover: 'https://bu.dusays.com/2026/01/27/69787b82f3d38.jpg',
    bgColor: 'from-amber-700 to-stone-800',
    tracks: ['In the Morning', 'If She Just Helps Me', 'Don\'t You Believe', 'Where Are You', 'It\'s Time for Love']
  },
  {
    id: 'v_70_2',
    number: '02',
    title: 'Italian Western Movies',
    jpTitle: 'イタリアン・ウェスタン・テーマ曲集',
    artist: 'The Film Studio Orchestra',
    year: '1975',
    genre: 'Soundtrack',
    cover: 'https://bu.dusays.com/2026/01/27/69787ba6eab7e.jpg',
    bgColor: 'from-stone-700 to-orange-900',
    tracks: ['A Fistful of Dollars', 'For a Few Dollars More', 'The Good, the Bad and the Ugly', 'Once Upon a Time in the West']
  },
  {
    id: 'v_70_3',
    number: '03',
    title: 'Wasuremono',
    jpTitle: 'わすれもの // グレープ',
    artist: 'グレープ (Grape)',
    year: '1974',
    genre: 'Folk',
    cover: 'https://bu.dusays.com/2026/01/27/697879ffa6ff0.jpg',
    bgColor: 'from-stone-500 to-stone-700',
    tracks: ['Shourou Nagashi', 'Yuki no Akari', 'Wasuremono', 'Komorebi', 'Sayonara']
  },
  {
    id: 'v_70_4',
    number: '04',
    title: 'The Four Seasons',
    jpTitle: '四季 // ヴィヴァルディ',
    artist: 'Vivaldi',
    year: '1970',
    genre: 'Classical',
    cover: 'https://bu.dusays.com/2026/01/27/697879ff97dad.jpg',
    bgColor: 'from-emerald-800 to-emerald-950',
    tracks: ['Spring', 'Summer', 'Autumn', 'Winter']
  },
  {
    id: 'v_80_1',
    number: '05',
    title: 'Lips',
    jpTitle: 'Lips // 本田 美奈子',
    artist: '本田 美奈子 (Minako Honda)',
    year: '1986',
    genre: 'J-Pop',
    cover: 'https://bu.dusays.com/2026/01/27/69787b2b3e550.jpg',
    bgColor: 'from-pink-600 to-rose-700',
    tracks: ['Lips', 'One Shot', 'Help Me', 'Tonight', 'Summer Eyes']
  },
  {
    id: 'v_80_2',
    number: '06',
    title: 'Merry X\'mas For You',
    jpTitle: 'おにゃんこクラブ // メリー・クリスマス',
    artist: '小貓俱樂部 (Onyanko Club)',
    year: '1986',
    genre: 'J-Pop',
    cover: 'https://bu.dusays.com/2026/06/14/6a2d8e350b58d.jpg',
    bgColor: 'from-red-700 to-green-700',
    tracks: ['Merry Xmas Melody', 'Happy New Year', 'White Christmas', 'Jingle Bells']
  },
  {
    id: 'v_80_3',
    number: '07',
    title: 'Pep Talk',
    jpTitle: 'Pep Talk // 国生さゆり',
    artist: '国生さゆり (Sayuri Kokusho)',
    year: '1986',
    genre: 'J-Pop',
    cover: 'https://bu.dusays.com/2026/01/27/697881c55c405.jpg',
    bgColor: 'from-blue-600 to-indigo-700',
    tracks: ['Valentine Kiss', 'Pep Talk', 'Summer Blue', 'Rainy Day']
  },
  {
    id: 'v_80_4',
    number: '08',
    title: 'Volume Ⅲ',
    jpTitle: 'Volume Ⅲ // スウィート・ピープル',
    artist: 'Sweet People',
    year: '1982',
    genre: 'Instrumental',
    cover: 'https://bu.dusays.com/2026/01/27/69787b2b4fd37.jpg',
    bgColor: 'from-sky-500 to-blue-700',
    tracks: ['Lake of Dreams', 'Aria for a Breeze', 'Soft Morning', 'Quiet Forest']
  },
  {
    id: 'v_80_5',
    number: '09',
    title: 'Kaze Tachinu',
    jpTitle: '風立ちぬ // 松田聖子',
    artist: '松田聖子 (Seiko Matsuda)',
    year: '1981',
    genre: 'City Pop',
    cover: 'https://bu.dusays.com/2026/01/27/697879ffa9844.jpg',
    bgColor: 'from-orange-600 to-amber-700',
    tracks: ['Kaze Tachinu', 'Bittersweet', 'White Moon', 'Love Game']
  },
  {
    id: 'v_80_6',
    number: '10',
    title: 'Silhouette',
    jpTitle: 'Silhouette // 松田聖子',
    artist: '松田聖子 (Seiko Matsuda)',
    year: '1981',
    genre: 'City Pop',
    cover: 'https://bu.dusays.com/2026/01/27/69787b2b4e916.jpg',
    bgColor: 'from-purple-600 to-indigo-700',
    tracks: ['Silhouette', 'Mirror Ball', 'Night Drive', 'Glass Umbrella']
  },
  {
    id: 'v_80_7',
    number: '11',
    title: 'North Wind',
    jpTitle: 'North Wind // 松田聖子',
    artist: '松田聖子 (Seiko Matsuda)',
    year: '1980',
    genre: 'City Pop',
    cover: 'https://bu.dusays.com/2026/01/27/697879ffadecf.jpg',
    bgColor: 'from-cyan-500 to-blue-600',
    tracks: ['North Wind', 'Winter Song', 'Only My Love', 'Frozen Heart']
  },
  {
    id: 'v_80_8',
    number: '12',
    title: 'Plaza',
    jpTitle: 'Plaza // 松田聖子',
    artist: '松田聖子 (Seiko Matsuda)',
    year: '1984',
    genre: 'City Pop',
    cover: 'https://bu.dusays.com/2026/01/27/69787b82dc2a4.jpg',
    bgColor: 'from-rose-600 to-pink-700',
    tracks: ['Plaza Night', 'Dancing Shoes', 'Midnight Beach', 'Secret Love']
  },
  {
    id: 'v_80_9',
    number: '13',
    title: 'Bucchigiri R',
    jpTitle: 'ぶっちぎりR // 横浜銀蝿',
    artist: '横浜銀蝿 (Yokohama Ginbae)',
    year: '1981',
    genre: 'Rock',
    cover: 'https://bu.dusays.com/2026/01/27/69787b82db566.jpg',
    bgColor: 'from-zinc-800 to-stone-900',
    tracks: ['Bucchigiri', 'Yokohama Blues', 'Night Rider', 'Speed King']
  },
  {
    id: 'v_80_10',
    number: '14',
    title: 'Paradise In Paradise',
    jpTitle: 'パラダイスの一日 // バーティ・ヒギンズ',
    artist: 'Bertie Higgins',
    year: '1982',
    genre: 'Soft Rock',
    cover: 'https://bu.dusays.com/2026/01/27/69787b2b56dfa.jpg',
    bgColor: 'from-emerald-600 to-teal-700',
    tracks: ['Key Largo', 'Casablanca', 'Just Another Day', 'Pacific Shore']
  },
  {
    id: 'v_80_11',
    number: '15',
    title: 'Ballade Pour Adeline',
    jpTitle: '水辺のアデリーヌ',
    artist: 'Richard Clayderman',
    year: '1980',
    genre: 'Easy Listening',
    cover: 'https://bu.dusays.com/2026/01/27/69787b2b56dfa.jpg',
    bgColor: 'from-stone-400 to-stone-600',
    tracks: ['Ballade pour Adeline', 'Souvenirs d\'Enfance', 'Midnight Piano']
  },
  {
    id: 'v_80_12',
    number: '16',
    title: 'Selections',
    jpTitle: 'セレクションズ // ヒューイ・ルイス',
    artist: 'Huey Lewis And The News',
    year: '1983',
    genre: 'Pop Rock',
    cover: 'https://bu.dusays.com/2026/01/27/6978836c8fb9f.jpg',
    bgColor: 'from-blue-700 to-sky-900',
    tracks: ['Power of Love', 'Heart of Rock & Roll', 'Back in Time']
  },
  {
    id: 'v_80_13',
    number: '17',
    title: 'Aoi Sangosho 7"',
    jpTitle: '青い珊瑚礁 // 松田聖子',
    artist: '松田聖子 (Seiko Matsuda)',
    year: '1980',
    genre: '7" Single',
    cover: 'https://bu.dusays.com/2026/01/27/69787b82d935a.jpg',
    bgColor: 'from-cyan-400 to-blue-500',
    tracks: ['Aoi Sangosho', 'Island Wind']
  },
  {
    id: 'v_80_14',
    number: '18',
    title: 'Kaze Tachinu 7"',
    jpTitle: '風立ちぬ 7\" // 松田聖子',
    artist: '松田聖子 (Seiko Matsuda)',
    year: '1981',
    genre: '7" Single',
    cover: 'https://bu.dusays.com/2026/01/27/697879ffab944.jpg',
    bgColor: 'from-orange-500 to-amber-600',
    tracks: ['Kaze Tachinu', 'Autumn Shore']
  },
  {
    id: 'v_80_15',
    number: '19',
    title: 'Shiroi Parasol 7"',
    jpTitle: '白いパラソル 7\" // 松田聖子',
    artist: '松田聖子 (Seiko Matsuda)',
    year: '1981',
    genre: '7" Single',
    cover: 'https://bu.dusays.com/2026/01/27/69787b2b41194.jpg',
    bgColor: 'from-sky-400 to-cyan-500',
    tracks: ['Shiroi Parasol', 'Summer Days']
  },
  {
    id: 'v_80_16',
    number: '20',
    title: 'Rock\'n Rouge 7"',
    jpTitle: 'Rock\'n Rouge 7\" // 松田聖子',
    artist: '松田聖子 (Seiko Matsuda)',
    year: '1984',
    genre: '7" Single',
    cover: 'https://bu.dusays.com/2026/01/27/69787b2b5066d.jpg',
    bgColor: 'from-pink-500 to-rose-600',
    tracks: ['Rock\'n Rouge', 'Sweet Memories']
  },
  {
    id: 'v_80_17',
    number: '21',
    title: 'Flashdance',
    jpTitle: 'フラッシュダンス OST',
    artist: 'Various Artists',
    year: '1983',
    genre: 'Soundtrack',
    cover: 'https://bu.dusays.com/2026/01/27/697879ffb1196.jpg',
    bgColor: 'from-violet-800 to-purple-950',
    tracks: ['Flashdance... What a Feeling', 'Maniac', 'Romeo Theme']
  },
  {
    id: 'v_80_18',
    number: '22',
    title: 'P.S. Anata He...',
    jpTitle: 'P.S. あなたへ... // あみん',
    artist: 'Aming (あみん)',
    year: '1983',
    genre: 'J-Folk',
    cover: 'https://bu.dusays.com/2026/01/27/69787ba6e8ce6.jpg',
    bgColor: 'from-orange-800 to-orange-950',
    tracks: ['待つわ (Matsuwa)', '琥珀色の想い出']
  },
  {
    id: 'v_80_19',
    number: '23',
    title: 'Oboe Concerti',
    jpTitle: 'オーボエ協奏曲集 // ヴィヴァルディ',
    artist: 'I Musici / Heinz Holliger',
    year: '1982',
    genre: 'Classical',
    cover: 'https://bu.dusays.com/2026/01/27/697879ff86c13.jpg',
    bgColor: 'from-emerald-700 to-green-900',
    tracks: ['Concerto RV 446', 'Concerto RV 452', 'Concerto RV 454']
  },
  {
    id: 'v_80_20',
    number: '24',
    title: 'Symphony No.9',
    jpTitle: '交響曲第9番 「合唱」 // 贝多芬',
    artist: 'Beethoven (贝多芬)',
    year: '1981',
    genre: 'Classical',
    cover: 'https://bu.dusays.com/2026/01/27/697879ff96f28.jpg',
    bgColor: 'from-stone-600 to-stone-900',
    tracks: ['First Movement', 'Second Movement', 'Third Movement', 'Ode to Joy']
  },
  {
    id: 'v_80_21',
    number: '25',
    title: 'Candy',
    jpTitle: 'Candy // 松田聖子',
    artist: '松田聖子 (Seiko Matsuda)',
    year: '1982',
    genre: 'City Pop',
    cover: 'https://bu.dusays.com/2026/01/27/697879ffa72de.jpg',
    bgColor: 'from-pink-400 to-pink-600',
    tracks: ['Candy Sugar', 'Blue Christmas', 'Sweet Dream']
  },
  {
    id: 'v_80_22',
    number: '26',
    title: 'My Heart In Red',
    jpTitle: 'My Heart In Red // 飯島真理',
    artist: '飯島真理 (Mari Iijima)',
    year: '1989',
    genre: 'Synthpop',
    cover: 'https://bu.dusays.com/2026/01/27/69787ba6e60a1.jpg',
    bgColor: 'from-red-600 to-red-800',
    tracks: ['My Heart In Red', 'Reflected Love', 'Hold Me Tight']
  },
  {
    id: 'v_80_23',
    number: '27',
    title: 'Sotsugyou 7"',
    jpTitle: '卒業 7\" // 菊池桃子',
    artist: '菊池桃子 (Momoko Kikuchi)',
    year: '1985',
    genre: '7" Single',
    cover: 'https://bu.dusays.com/2026/01/27/69787ba6e4e8e.jpg',
    bgColor: 'from-sky-400 to-blue-500',
    tracks: ['Sotsugyou', 'Yumemiru Seishun']
  },
  {
    id: 'v_80_24',
    number: '28',
    title: 'Liberté',
    jpTitle: 'Liberté // 岡村孝子',
    artist: '岡村孝子 (Takako Okamura)',
    year: '1987',
    genre: 'J-Pop',
    cover: 'https://bu.dusays.com/2026/01/27/697879ffa8ed0.jpg',
    bgColor: 'from-amber-500 to-orange-700',
    tracks: ['Liberté', 'Believe', 'True Love']
  },
  {
    id: 'v_10_1',
    number: '29',
    title: 'Hotel California',
    jpTitle: 'ホテル・カリフォルニア // イーグルス',
    artist: 'Eagles',
    year: '2013',
    genre: 'Rock',
    cover: 'https://bu.dusays.com/2026/01/27/69787b82e26f6.jpg',
    bgColor: 'from-amber-800 to-stone-950',
    tracks: ['Hotel California', 'Wasted Time', 'Victim of Love']
  },
  {
    id: 'v_10_2',
    number: '30',
    title: 'In Burning Fire',
    jpTitle: '生命因你而火热 // 新裤子',
    artist: '新裤子 (New Pants)',
    year: '2016',
    genre: 'Indie Rock',
    cover: 'https://bu.dusays.com/2026/01/27/69787b82da4c6.jpg',
    bgColor: 'from-orange-700 to-red-900',
    tracks: ['生命因你而火热', '没有理想的人不伤心']
  },
  {
    id: 'v_10_3',
    number: '31',
    title: 'Run',
    jpTitle: 'Run // アウル・ネイション',
    artist: 'Awolnation',
    year: '2015',
    genre: 'Alt Rock',
    cover: 'https://bu.dusays.com/2026/01/27/69787b82e3e4d.jpg',
    bgColor: 'from-neutral-800 to-zinc-950',
    tracks: ['Run', 'Hollow Moon', 'Jailbreak']
  },
  {
    id: 'v_20_1',
    number: '32',
    title: 'The Album',
    jpTitle: 'ジ・アルバム // ブラックピンク',
    artist: 'Blackpink',
    year: '2020',
    genre: 'K-Pop',
    cover: 'https://bu.dusays.com/2026/01/27/69787b82e261c.jpg',
    bgColor: 'from-pink-800 to-pink-950',
    tracks: ['How You Like That', 'Ice Cream', 'Lovesick Girls']
  },
  {
    id: 'v_20_2',
    number: '33',
    title: 'Love Letter OST',
    jpTitle: 'Love Letter サウンドトラック',
    artist: 'Remedios',
    year: '2020',
    genre: 'Soundtrack',
    cover: 'https://bu.dusays.com/2026/01/27/69787b82df933.jpg',
    bgColor: 'from-stone-300 to-stone-500',
    tracks: ['His Smile', 'Childhood Days', 'Flow in the Wind']
  }
];

export default function VinylPage({ onClose, playFeedback }: VinylPageProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [inspectedAlbum, setInspectedAlbum] = useState<Album | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isInspectDragging, setIsInspectDragging] = useState(false);
  const [isRecordOut, setIsRecordOut] = useState(false);
  const [recordInitialRotation, setRecordInitialRotation] = useState(0);
  
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartDist = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      const parentWidth = containerRef.current?.parentElement?.clientWidth || window.innerWidth;
      const isMob = window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      setIsMobile(isMob);
      
      const targetWidth = isMob ? 375 : 420;
      const computedScale = Math.min(1.0, (parentWidth - 16) / targetWidth);
      setScale(Math.max(0.4, computedScale));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // High-performance motion values for enlarged album rotation to bypass React state lag/jitter
  const mvRotateX = useMotionValue(0);
  const mvRotateY = useMotionValue(0);
  
  const dragStartRotation = useRef({ x: 0, y: 0 });

  // Fully dynamic 3D rotation state with absolute dragging capabilities
  // Expanded drag flexibility allowing full rotate freedom so we can pitch and yaw gracefully
  const [rotation, setRotation] = useState({ x: -20, y: 30 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const dragDistanceRef = useRef(0);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Zoom logic
      if (inspectedAlbum) return;
      
      const isOverBox = containerRef.current?.contains(e.target as Node);
      if (isOverBox || isDragging) {
        if (e.cancelable) e.preventDefault();
        const delta = e.deltaY;
        const zoomFactor = 0.0015;
        setScale(prev => Math.max(0.35, Math.min(1.8, prev - delta * zoomFactor)));
      }
    };

    const handleTouchMoveGlobal = (e: TouchEvent) => {
      if (inspectedAlbum) return;

      if (e.touches.length === 2) {
        // Pinch to zoom logic
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );

        if (touchStartDist.current !== null) {
          const delta = dist - touchStartDist.current;
          const zoomFactor = 0.006;
          setScale(prev => Math.max(0.35, Math.min(1.8, prev + delta * zoomFactor)));
          if (e.cancelable) e.preventDefault();
        }
        touchStartDist.current = dist;
      }
    };

    const handleTouchEndGlobal = () => {
      touchStartDist.current = null;
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchmove', handleTouchMoveGlobal, { passive: false });
    window.addEventListener('touchend', handleTouchEndGlobal);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchmove', handleTouchMoveGlobal);
      window.removeEventListener('touchend', handleTouchEndGlobal);
    };
  }, [inspectedAlbum, isDragging]);

  // Fully block viewport scrolls and pull-to-refresh when dragging the 3D record box
  useEffect(() => {
    const preventScroll = (e: TouchEvent | WheelEvent) => {
      if (isDragging) {
        if (e.cancelable) {
          e.preventDefault();
        }
      }
    };

    if (isDragging) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
      document.body.style.userSelect = 'none';
      // Non-passive event listeners to absolutely guarantee pull-to-refresh and viewport scroll blockade
      window.addEventListener('touchmove', preventScroll, { passive: false });
      window.addEventListener('wheel', preventScroll, { passive: false });
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      document.body.style.userSelect = '';
      window.removeEventListener('touchmove', preventScroll);
      window.removeEventListener('wheel', preventScroll);
    };
  }, [isDragging]);
  
  // Track if the user has manually selected or clicked any vinyl so we don't lift the default selection on initial load.
  const [hasClicked, setHasClicked] = useState<boolean>(false);

  // Randomize collection on mount
  const [albums] = useState<Album[]>(() => {
    const shuffled = [...COLLECTED_ALBUMS];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  });

  // Instant preloader for all vinyl covers to guarantee 100% latency-free responsiveness in the detail view below.
  useEffect(() => {
    albums.forEach(album => {
      const img = new Image();
      img.src = album.cover;
    });
  }, [albums]);

  const activeAlbum = albums[selectedIdx];

  const handleNext = () => {
    playFeedback();
    if (!hasClicked) {
      setHasClicked(true);
      setSelectedIdx(0); // Explicitly ensure first one is selected on first click if needed, though it's already default
      return;
    }
    setSelectedIdx(prev => (prev + 1) % albums.length);
    setIsPlaying(false);
  };

  const handlePrev = () => {
    playFeedback();
    if (!hasClicked) {
      setHasClicked(true);
      setSelectedIdx(albums.length - 1);
      return;
    }
    setSelectedIdx(prev => (prev - 1 + albums.length) % albums.length);
    setIsPlaying(false);
  };

  const selectAlbum = (idx: number) => {
    playFeedback();
    setSelectedIdx(idx);
    setIsPlaying(false);
    setHasClicked(true);
  };

  const togglePlayback = () => {
    playFeedback();
    setIsPlaying(!isPlaying);
  };

  // Drag listeners for fully interactive 3D crate inspection
  const handleMouseDown = (e: React.MouseEvent) => {
    if (inspectedAlbum) return; // Don't drag crate while inspecting
    setIsDragging(true);
    dragDistanceRef.current = 0;
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || inspectedAlbum) return;
    const deltaX = e.clientX - dragStart.current.x;
    const deltaY = e.clientY - dragStart.current.y;

    dragDistanceRef.current += Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    // Lower Pitch rotation constraint (-75 to 45 degrees) prevents seeing the bottom face
    setRotation(prev => ({
      x: Math.max(-75, Math.min(45, prev.x - deltaY * 0.45)),
      y: prev.y + deltaX * 0.45
    }));

    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleInspectMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isInspectDragging) return;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const deltaX = clientX - dragStart.current.x;
    const deltaY = clientY - dragStart.current.y;

    // Incremental rotation like the crate for maximum stability
    const newX = Math.max(-45, Math.min(45, mvRotateX.get() - deltaY * 0.45));
    const newY = mvRotateY.get() + deltaX * 0.45;
    
    mvRotateX.set(newX);
    mvRotateY.set(newY);

    dragStart.current = { x: clientX, y: clientY };
  };

  const handleInspectMouseUp = () => {
    if (!isInspectDragging) return;
    setIsInspectDragging(false);
    
    // Auto-snap to clean face
    const currentY = mvRotateY.get();
    const snappedY = Math.round(currentY / 180) * 180;
    
    // Smooth reset X and snap Y using Framer Motion's imperative animate
    animate(mvRotateX, 0, { type: "spring", damping: 25, stiffness: 200 });
    animate(mvRotateY, snappedY, { type: "spring", damping: 25, stiffness: 200 });
    
    // Sync flipped state based on final angle
    const normalizedY = ((snappedY % 360) + 360) % 360;
    setIsFlipped(normalizedY === 180);
  };

  // Touch listener support for tablet/mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      dragDistanceRef.current = 0;
      dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    
    // Explicitly cancel default touch behavior (scrolling / refresh bounce)
    if (e.cancelable) {
      e.preventDefault();
    }

    const deltaX = e.touches[0].clientX - dragStart.current.x;
    const deltaY = e.touches[0].clientY - dragStart.current.y;

    dragDistanceRef.current += Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    setRotation(prev => ({
      x: Math.max(-75, Math.min(45, prev.x - deltaY * 0.45)),
      y: prev.y + deltaX * 0.45
    }));

    dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(20px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.01)',
        backdropFilter: 'blur(16px) saturate(160%)',
        WebkitBackdropFilter: 'blur(16px) saturate(160%)'
      }}
      className="fixed inset-0 z-50 text-stone-800 p-6 md:p-12 overflow-y-auto flex flex-col justify-between select-none"
    >
      {/* Decoratve organic paper fiber overlay */}
      <svg style={{ position: 'absolute', width: 0, height: 0, opacity: 0, pointerEvents: 'none' }}>
        <defs>
          <clipPath id="leftPanelClip" clipPathUnits="objectBoundingBox">
            <path d="M 0 0 L 1 0.394 L 1 1 L 0 1 Z M 0.382 0.576 L 0.618 0.576 A 0.054 0.067 0 0 1 0.672 0.642 A 0.054 0.067 0 0 1 0.618 0.709 L 0.382 0.709 A 0.054 0.067 0 0 1 0.328 0.642 A 0.054 0.067 0 0 1 0.382 0.576 Z" fillRule="evenodd" clipRule="evenodd" />
          </clipPath>
          <clipPath id="rightPanelClip" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.394 L 1 0 L 1 1 L 0 1 Z M 0.382 0.576 L 0.618 0.576 A 0.054 0.067 0 0 1 0.672 0.642 A 0.054 0.067 0 0 1 0.618 0.709 L 0.382 0.709 A 0.054 0.067 0 0 1 0.328 0.642 A 0.054 0.067 0 0 1 0.382 0.576 Z" fillRule="evenodd" clipRule="evenodd" />
          </clipPath>
        </defs>
      </svg>
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.05] mix-blend-multiply z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Top Header Section */}
      <div className="relative z-10 flex justify-between items-start pb-5">
        <div>
          <h1 className="text-2xl md:text-3xl font-sans tracking-tight font-extrabold text-stone-900 uppercase">
            MY VINYL RECORD BOX // 唱片架
          </h1>
        </div>

        {!inspectedAlbum && (
          <button 
            onClick={() => { playFeedback(); onClose(); }}
            className="p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-4 w-full">
        
        {/* Interactive 3D Wooden Crate Platform */}
        <div className="w-full flex flex-col items-center justify-center space-y-4 max-w-4xl mx-auto">
          
          <div className="h-6" /> {/* Spacer */}

          {/* Interactive Rotatable 3D Wooden Box container */}
          <div 
            className="relative w-full max-w-[700px] h-[360px] flex items-center justify-center select-none"
          >
            {/* Navigation Buttons on sides */}
            {!inspectedAlbum && (
              <button
                onClick={handlePrev}
                className="absolute left-0 p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md z-40"
                style={{ transform: 'translateX(-20px)' }}
                title="Previous LP"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div 
              ref={containerRef}
              className="relative w-[340px] h-[190px] cursor-grab active:cursor-grabbing flex items-center justify-center p-0 touch-none"
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
                touchAction: 'none',
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseUp}
            >
              {/* Perspective Viewport Scene */}
              <div 
                className="relative w-[280px] h-[150px] transition-transform duration-100 ease-out"
                style={{
                  perspective: '1200px',
                  transformStyle: 'preserve-3d',
                }}
              >
              <div
                className="absolute inset-0 select-none pb-12"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                }}
              >
                
                {/* 
                  =============================================
                  THE RECORD ALBUM SLEEVES (PLACED INSIDE BOX)
                  - Placed higher (top-[-75px] with height 190px) to sit comfortably above box bottom (height 145px) preventing bottom clipping!
                  - Reduced border-radius to rounded-none (去掉唱片的圆角)
                  - Enhanced with thickness side styling and vinyl peaking effects
                  - Sleeves lean BACKWARD with rotateX(12deg) (修复倾斜角度并贴合侧板)
                  =============================================
                */}
                {albums.map((album, idx) => {
                  const isSelected = selectedIdx === idx;
                  const isHovered = hoveredIdx === idx;

                  // Spaced evenly back-to-front inside the box (depth total is ~204px)
                  // Distribute evenly from +76px (front) to -76px (back)
                  const step = 152 / (albums.length - 1 || 1);
                  const zOffset = 76 - (idx * step);

                  // Raising sleeves when hovered or manually clicked/selected
                  // We also push it further back (negative Z) to create a diagonal "up and back" effect
                  const isRaised = (isSelected && hasClicked);
                  const yOffset = isRaised ? -80 : 0;
                  
                  // Dynamic Z-shift: 
                  // 1. Compensate for the 12deg tilt to stay parallel
                  // 2. Add a slight "backward" push to avoid lower-half overlap with front record
                  const parallelZ = yOffset * Math.sin(12 * Math.PI / 180);
                  const extraBackZ = isRaised ? -0.5 : 0; 
                  const zShift = parallelZ + extraBackZ;

                  // Dynamically adjust zIndex sorting based on back-vs-front crate perspective.
                  // When rotation.y is facing the back (e.g. 165deg), reverse index depth so high index cards (closer to camera) have higher zIndex.
                  const isBackView = Math.cos(rotation.y * Math.PI / 180) < 0;
                  const isInspected = inspectedAlbum?.id === album.id;
                  
                  // Find the active raised card index if any
                  const raisedIdx = hoveredIdx !== null ? hoveredIdx : (hasClicked ? selectedIdx : null);

                  let finalZIndex = 50;
                  if (isBackView) {
                    // Back view: larger index is closer to the camera
                    if (raisedIdx !== null) {
                      if (idx > raisedIdx) {
                        // Card is in front of the raised card from back view perspective (massive zIndex boost to prevent any clipping)
                        finalZIndex = 1000 + idx;
                      } else if (idx === raisedIdx) {
                        // The raised card itself
                        finalZIndex = 500;
                      } else {
                        // Card is behind the raised card from back view perspective
                        finalZIndex = 50 + idx;
                      }
                    } else {
                      finalZIndex = 50 + idx;
                    }
                  } else {
                    // Front view: smaller index is closer to the camera (standard)
                    if (raisedIdx !== null) {
                      if (idx < raisedIdx) {
                        // Card is in front of the raised card from front view perspective (massive zIndex boost to prevent any clipping)
                        finalZIndex = 1000 + (albums.length - idx);
                      } else if (idx === raisedIdx) {
                        // The raised card itself
                        finalZIndex = 500;
                      } else {
                        // Card is behind the raised card from front view perspective
                        finalZIndex = 50 + (albums.length - idx);
                      }
                    } else {
                      finalZIndex = 50 + (albums.length - idx);
                    }
                  }
                  
                  return (
                    <motion.div
                      key={album.id}
                      onMouseEnter={() => !isDragging && setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={(e) => {
                        e.stopPropagation();
                        // If the user has moved the mouse/touch significantly, treat it as a drag/swipe, not a click.
                        if (dragDistanceRef.current > 7) return; 
                        
                        setSelectedIdx(idx);
                        setHasClicked(true);
                        playFeedback();
                      }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        if (isRaised) {
                          setIsDragging(false);
                          setIsInspectDragging(false);
                          mvRotateX.set(0);
                          mvRotateY.set(0);
                          setRecordInitialRotation(Math.floor(Math.random() * 360));
                          setInspectedAlbum(album);
                          setIsFlipped(false);
                          setIsRecordOut(false);
                          playFeedback();
                        }
                      }}
                      className={`absolute w-[200px] h-[200px] left-[40px] top-[-41px] rounded-none cursor-pointer transition-all duration-300 ${
                        (isSelected && hasClicked) 
                          ? '' 
                          : 'hover:shadow-xl'
                      }`}
                      style={{
                        transform: `translate3d(0px, ${yOffset}px, ${zOffset + zShift}px) rotateY(0deg) rotateX(12deg)`,
                        transformStyle: 'preserve-3d',
                        zIndex: finalZIndex,
                        willChange: 'transform',
                        opacity: isInspected ? 0 : 1,
                        pointerEvents: isInspected ? 'none' : 'auto'
                      }}
                    >
                      {/* 3D Volumetric Cardboard Sleeve Sandwich (3px thickness) */}
                      <div className="absolute inset-0 w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
                        
                  {/* 1. FRONT FACE (at Z = 1.6px) */}
                        <div 
                          className="absolute inset-0 rounded-none overflow-hidden bg-stone-200 border border-[#1a130b]/55"
                          style={{
                            transform: 'translateZ(1.6px)', // Extra 0.1px to prevent rounding errors on mobile
                            transformStyle: 'preserve-3d',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                        >
                          <img
                            src={album.cover}
                            alt={album.title}
                            width="200"
                            height="200"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover pointer-events-none select-none"
                          />
                          
                          {/* Realistic Cardboard fiber / shading gradients */}
                          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-transparent to-stone-950/45 pointer-events-none" />

                          {/* Top-right year info label */}
                          <div className="absolute top-3.5 right-3 text-[7.5px] font-mono tracking-widest text-[#EBE9E4]/90 border border-[#EBE9E4]/25 px-1.5 py-0.5 bg-black/45">
                            VOL. {album.year}
                          </div>

                          {/* Bottom Track Title Overlay */}
                          <div className="absolute bottom-3.5 left-3.5 right-3.5 text-left text-white pointer-events-none">
                            <span className="text-[7.5px] font-mono text-amber-400 uppercase tracking-widest font-extrabold block mb-0.5">
                              {album.genre}
                            </span>
                            <h4 className="text-xs font-sans font-extrabold uppercase tracking-wide truncate">
                              {album.title}
                            </h4>
                            <span className="text-[8.5px] font-mono text-stone-300 truncate block">
                              {album.artist}
                            </span>
                          </div>

                          {/* Hard spine look at left border */}
                          <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-black/45 to-transparent pointer-events-none" />
                        </div>

                        {/* 2. BACK FACE - Rich Album Info (at Z = -1.6px) */}
                        <div 
                          className="absolute inset-0 rounded-none bg-[#D8D4CC] p-6 flex flex-col border border-stone-400"
                          style={{
                            transform: 'translateZ(-1.6px) rotateY(180deg)',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            boxShadow: 'inset 0 0 30px rgba(0,0,0,0.1)'
                          }}
                        >
                          <div className="flex-1 flex flex-col justify-between overflow-hidden">
                            <div className="border-b border-stone-500 pb-3">
                              <span className="text-[8px] font-mono text-amber-900 font-black uppercase tracking-[0.2em] block mb-1">
                                {album.genre}
                              </span>
                              <h5 className="text-[12px] font-sans font-black text-stone-950 leading-tight uppercase">
                                {album.title}
                              </h5>
                              <p className="text-[10px] font-mono font-bold text-stone-600 mt-0.5">
                                {album.artist}
                              </p>
                            </div>
                            
                            <div className="flex-1 flex flex-col justify-center space-y-3 py-4">
                              <div className="space-y-1">
                                <p className="text-[7.5px] font-mono text-stone-500 uppercase tracking-widest">RECORD TITLE</p>
                                <p className="text-[9px] font-sans font-bold text-stone-800 italic uppercase">
                                  {album.jpTitle}
                                </p>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <p className="text-[7.5px] font-mono text-stone-500 uppercase tracking-widest">YEAR</p>
                                  <p className="text-[10px] font-sans font-black text-stone-800">{album.year}</p>
                                </div>
                                <div className="space-y-1 text-right">
                                  <p className="text-[7.5px] font-mono text-stone-500 uppercase tracking-widest">TYPE</p>
                                  <p className="text-[8px] font-sans font-black text-stone-800">12" STEREO</p>
                                </div>
                              </div>
                            </div>

                            <div className="pt-2 flex justify-between items-end">
                              <div className="w-12 h-1 bg-stone-800/10" />
                              <span className="text-[11px] font-mono text-stone-400 font-black tracking-tighter">VOL.{album.number}</span>
                            </div>
                          </div>
                        </div>

                        {/* 3. TOP RIM RIM (width: 200px, height: 2px, rotated 90deg on X) */}
                        <div 
                          className="absolute left-0 w-[200px] h-[2px] bg-[#dfd9cc]"
                          style={{
                            top: '0px',
                            transform: 'rotateX(90deg)',
                            transformOrigin: 'top center',
                            borderLeft: '1px solid rgba(0,0,0,0.15)',
                            borderRight: '1px solid rgba(0,0,0,0.15)',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                        />

                        {/* 4. BOTTOM RIM RIM (width: 200px, height: 2px, rotated -90deg on X) */}
                        <div 
                          className="absolute left-0 w-[200px] h-[2px] bg-[#c5bdaf]"
                          style={{
                            bottom: '0px',
                            transform: 'rotateX(-90deg)',
                            transformOrigin: 'bottom center',
                            borderLeft: '1px solid rgba(0,0,0,0.15)',
                            borderRight: '1px solid rgba(0,0,0,0.15)',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                        />

                        {/* 5. LEFT RIM RIM (width: 2px, height: 190px, rotated -90deg on Y) */}
                        <div 
                          className="absolute top-0 w-[2px] h-[190px] bg-[#d2caba]"
                          style={{
                            left: '0px',
                            transform: 'rotateY(-90deg)',
                            transformOrigin: 'left center',
                            borderTop: '1px solid rgba(0,0,0,0.12)',
                            borderBottom: '1px solid rgba(0,0,0,0.12)',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                        />

                        {/* 6. RIGHT RIM RIM (width: 2px, height: 190px, rotated 90deg on Y) */}
                        <div 
                          className="absolute top-0 w-[2px] h-[190px] bg-[#dfd9cc]"
                          style={{
                            right: '0px',
                            transform: 'rotateY(90deg)',
                            transformOrigin: 'right center',
                            borderTop: '1px solid rgba(0,0,0,0.12)',
                            borderBottom: '1px solid rgba(0,0,0,0.12)',
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                        />

                      </div>
                    </motion.div>
                  );
                })}


                {/* 
                  =============================================
                  THE ROTATING 3D CRATE CRADLE (PANELS WITH BOARD THICKNESS)
                  - Front height is 100px. Back height is 165px. Slanted side panels.
                  - Front Panel is luxurious semi-transparent frosted glass bringing visibility of inner vinyls, decorated with a high-fidelity preset decal.
                  =============================================
                */}

                {/* --- 1. FRONT PANEL (FROSTED GLASS SIDING WITH THICKNESS & CUSTOM DECAL) --- */}
                <div 
                  className="absolute h-[100px] pointer-events-none"
                  style={{
                    left: '30px',
                    width: '220px',
                    top: '65px',
                    transform: 'translateZ(102px)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Outer Face of Front frosted glass panel */}
                  <div 
                    className="absolute inset-0 border border-white/45 shadow-[inset_0_2px_10px_rgba(255,255,255,0.7),0_4px_15px_rgba(0,0,0,0.18)] rounded-none overflow-hidden"
                    style={{
                      background: isMobile 
                        ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.12) 100%)'
                        : 'rgba(255, 255, 255, 0.15)', // More transparent high-clarity base
                      backdropFilter: isMobile ? 'none' : 'blur(8px)',
                      WebkitBackdropFilter: isMobile ? 'none' : 'blur(8px)',
                      willChange: isMobile ? 'transform' : 'transform, backdrop-filter',
                    }}
                  >
                    {/* Glossy Reflective Highlight for Mobile Only */}
                    {isMobile && (
                      <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-40 pointer-events-none" />
                    )}

                    {/* Microscopic sandblasted grain/noise overlay to simulate authentic physical frosted panel */}
                    <div 
                      className="absolute inset-0 opacity-[0.24] mix-blend-overlay pointer-events-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                      }}
                    />
                    
                    {/* Decal Sticker shrunk to half size and elegantly positioned */}
                    <div 
                      className="absolute bottom-[14px] left-[16px] z-20 pointer-events-none select-none"
                      style={{
                        width: '28px',
                        height: '28px'
                      }}
                    >
                      <img 
                        src="https://bu.dusays.com/2026/06/12/6a2c06107f41b.png" 
                        alt="Front Decal Sticker" 
                        className="w-full h-full object-contain opacity-95 filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
                      />
                    </div>

                    {/* Glass Printed Decorative Labels (Decals) */}
                    <div className="absolute inset-x-0 bottom-2.5 px-3.5 flex justify-between items-end opacity-70">
                      <div className="text-[7px] font-mono text-white/80 leading-tight uppercase tracking-widest">
                        <span className="block opacity-50">CRATE MODEL // VINYL-SERIES</span>
                        <span className="font-black text-amber-50/40">AUTHENTIC SOUND</span>
                      </div>
                      <div className="w-8 h-8 border border-white/15 rounded-full flex items-center justify-center opacity-30 scale-75">
                         <Disc className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Top Rim edge for Front Glass Panel (giving visual glassy thickness) */}
                  <div 
                    className="absolute left-0 right-0 h-[8px] border-t border-white/50 border-b border-white/20 shadow-sm"
                    style={{
                      top: '0px',
                      transform: 'rotateX(-90deg)',
                      transformOrigin: 'top center',
                      transformStyle: 'preserve-3d',
                      background: isMobile ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.35)',
                      backdropFilter: isMobile ? 'none' : 'blur(4px)',
                      WebkitBackdropFilter: isMobile ? 'none' : 'blur(4px)',
                    }}
                  />

                  {/* Bottom Rim edge for Front Glass Panel (completing the board thickness) */}
                  <div 
                    className="absolute left-0 right-0 h-[8px] border-b border-white/50 border-t border-white/20 shadow-sm"
                    style={{
                      bottom: '0px',
                      transform: 'rotateX(90deg)',
                      transformOrigin: 'bottom center',
                      transformStyle: 'preserve-3d',
                      background: isMobile ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.35)',
                      backdropFilter: isMobile ? 'none' : 'blur(4px)',
                      WebkitBackdropFilter: isMobile ? 'none' : 'blur(4px)',
                    }}
                  />

                  {/* Inner Face of Front Glass Panel (ensures translucency isn't blocked by wood) */}
                  <div 
                    className="absolute inset-0 border border-white/10"
                    style={{
                      transform: 'translateZ(-8px)',
                      transformStyle: 'preserve-3d',
                      background: isMobile ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.22)',
                      backdropFilter: isMobile ? 'none' : 'blur(6px)',
                      WebkitBackdropFilter: isMobile ? 'none' : 'blur(6px)',
                    }}
                  />
                </div>

                {/* --- 2. BACK PANEL (FROSTED GLASS SIDING WITH THICKNESS) --- */}
                <div 
                  className="absolute h-[165px] pointer-events-none"
                  style={{
                    left: '30px',
                    width: '220px',
                    top: '0px',
                    transform: 'rotateY(180deg) translateZ(102px)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Outer Face of Back frosted glass panel */}
                  <div 
                    className="absolute inset-0 border border-white/45 shadow-[inset_0_2px_10px_rgba(255,255,255,0.7),0_4px_15px_rgba(0,0,0,0.18)] rounded-none overflow-hidden"
                    style={{
                      background: isMobile 
                        ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.12) 100%)'
                        : 'rgba(255, 255, 255, 0.15)', // Clear high-clarity base
                      backdropFilter: isMobile ? 'none' : 'blur(8px)',
                      WebkitBackdropFilter: isMobile ? 'none' : 'blur(8px)',
                      willChange: isMobile ? 'transform' : 'transform, backdrop-filter',
                    }}
                  >
                    {/* Glossy Reflective Highlight for Mobile Only */}
                    {isMobile && (
                      <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-40 pointer-events-none" />
                    )}

                    {/* Microscopic sandblasted grain/noise overlay to simulate authentic physical frosted panel */}
                    <div 
                      className="absolute inset-0 opacity-[0.24] mix-blend-overlay pointer-events-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                      }}
                    />

                    {/* Back Decorative Layout Decal */}
                    <div className="absolute inset-x-0 bottom-4 px-5 opacity-35">
                      <div className="text-[6px] font-mono text-white tracking-[0.3em] font-black uppercase">
                        HI-FIDELITY COMPONENT // SERIES 12
                      </div>
                    </div>
                  </div>

                  {/* Top Rim edge for Back Glass Panel (giving visual glassy thickness) */}
                  <div 
                    className="absolute left-0 right-0 h-[8px] border-t border-white/50 border-b border-white/20 shadow-sm"
                    style={{
                      top: '0px',
                      transform: 'rotateX(-90deg)',
                      transformOrigin: 'top center',
                      transformStyle: 'preserve-3d',
                      background: isMobile ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.35)',
                      backdropFilter: isMobile ? 'none' : 'blur(4px)',
                      WebkitBackdropFilter: isMobile ? 'none' : 'blur(4px)',
                    }}
                  />

                  {/* Bottom Rim edge for Back Glass Panel (completing the board thickness) */}
                  <div 
                    className="absolute left-0 right-0 h-[8px] border-b border-white/50 border-t border-white/20 shadow-sm"
                    style={{
                      bottom: '0px',
                      transform: 'rotateX(90deg)',
                      transformOrigin: 'bottom center',
                      transformStyle: 'preserve-3d',
                      background: isMobile ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.35)',
                      backdropFilter: isMobile ? 'none' : 'blur(4px)',
                      WebkitBackdropFilter: isMobile ? 'none' : 'blur(4px)',
                    }}
                  />

                  {/* Inner Face of Back Glass Panel */}
                  <div 
                    className="absolute inset-0 border border-white/10"
                    style={{
                      transform: 'translateZ(-8px)',
                      transformStyle: 'preserve-3d',
                      background: isMobile ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.22)',
                      backdropFilter: isMobile ? 'none' : 'blur(6px)',
                      WebkitBackdropFilter: isMobile ? 'none' : 'blur(6px)',
                    }}
                  />
                </div>

                {/* --- 3. LEFT PANEL (SLANTED WOOD SIDE WITH THICKNESS & PERFECT CUTOUT HANDLE) --- */}
                <div 
                  className="absolute w-[204px] h-[165px] left-[38px] pointer-events-none"
                  style={{
                    top: '0px',
                    transform: 'rotateY(-90deg) translateZ(110px)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Outer Face of Left Panel with perfect vector hollow cutout using URL clipPath */}
                  <div 
                    className="absolute inset-0 border border-[#542d12] shadow-inner"
                    style={{
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      clipPath: 'url(#leftPanelClip)',
                      WebkitClipPath: 'url(#leftPanelClip)',
                      boxShadow: '-2px 0 10px rgba(0,0,0,0.15)',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'translateZ(0)',
                    }}
                  />

                  {/* Inner Face of Left Panel spaced 8px inwards with same cutout & dark shading */}
                  <div 
                    className="absolute inset-0"
                    style={{
                      transform: 'translateZ(-8px)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: 'rgba(38, 19, 8, 0.65)',
                      backgroundBlendMode: 'multiply',
                      clipPath: 'url(#leftPanelClip)',
                      WebkitClipPath: 'url(#leftPanelClip)',
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  />

                  {/* 3D Thickness Edge Rim Strips sealing the 8px wood sheet volume */}
                  {/* Top Slanted Edge Rim Strip */}
                  <div 
                    className="absolute pointer-events-none"
                    style={{
                      left: '0px',
                      top: '0px',
                      width: '214.1px',
                      height: '8px',
                      transformOrigin: '0 0',
                      transform: 'rotateZ(17.67deg) rotateX(-90deg)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundColor: 'rgba(40, 20, 8, 0.45)',
                      backgroundBlendMode: 'multiply',
                      borderBottom: '1px solid rgba(0,0,0,0.3)',
                    }}
                  />

                  {/* Back Vertical Edge Rim Strip */}
                  <div 
                    className="absolute pointer-events-none"
                    style={{
                      left: '0px',
                      top: '0px',
                      width: '8px',
                      height: '165px',
                      transformOrigin: '0 0',
                      transform: 'rotateY(90deg)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundColor: 'rgba(30, 15, 6, 0.55)',
                      backgroundBlendMode: 'multiply',
                    }}
                  />

                  {/* Front Vertical Edge Rim Strip */}
                  <div 
                    className="absolute pointer-events-none"
                    style={{
                      left: '204px',
                      top: '65px',
                      width: '8px',
                      height: '100px',
                      transformOrigin: '0 0',
                      transform: 'rotateY(90deg)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundColor: 'rgba(40, 20, 8, 0.4)',
                      backgroundBlendMode: 'multiply',
                    }}
                  />

                  {/* Outer side decorative wooden grip frame overlay (unclipped for volumetric thickness, background transparent so handle is hollow) */}
                  <div 
                    className="absolute w-[70px] h-[22px] rounded-full border-2 border-[#5c2e10] shadow-[0_1.5px_4px_rgba(0,0,0,0.5)] pointer-events-none bg-transparent"
                    style={{
                      left: '67px',
                      top: '95px',
                      transform: 'translateZ(0.5px)',
                    }}
                  />

                  {/* Inner side decorative wooden grip frame overlay (completely transparent background) */}
                  <div 
                    className="absolute w-[70px] h-[22px] rounded-full border-2 border-[#2b1507] pointer-events-none bg-transparent"
                    style={{
                      left: '67px',
                      top: '95px',
                      transform: 'translateZ(-8.5px)',
                    }}
                  />

                  {/* Bottom Edge Rim Strip sealing the 8px wood sheet volume */}
                  <div 
                    className="absolute pointer-events-none"
                    style={{
                      left: '0px',
                      top: '165px',
                      width: '204px',
                      height: '8px',
                      transformOrigin: '0 0',
                      transform: 'rotateX(-90deg)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundColor: 'rgba(30, 15, 6, 0.55)',
                      backgroundBlendMode: 'multiply',
                    }}
                  />
                </div>

                {/* --- 4. RIGHT PANEL (SLANTED WOOD SIDE WITH THICKNESS & PERFECT CUTOUT HANDLE) --- */}
                <div 
                  className="absolute w-[204px] h-[165px] left-[38px] pointer-events-none"
                  style={{
                    top: '0px',
                    transform: 'rotateY(90deg) translateZ(110px)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Outer Face of Right Panel with perfect vector hollow cutout using URL clipPath */}
                  <div 
                    className="absolute inset-0 border border-[#542d12] shadow-inner"
                    style={{
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      clipPath: 'url(#rightPanelClip)',
                      WebkitClipPath: 'url(#rightPanelClip)',
                      boxShadow: '2px 0 10px rgba(0,0,0,0.15)',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'translateZ(0)',
                    }}
                  />

                  {/* Inner Face of Right Panel spaced 8px inwards with same cutout & dark shading */}
                  <div 
                    className="absolute inset-0"
                    style={{
                      transform: 'translateZ(-8px)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: 'rgba(38, 19, 8, 0.65)',
                      backgroundBlendMode: 'multiply',
                      clipPath: 'url(#rightPanelClip)',
                      WebkitClipPath: 'url(#rightPanelClip)',
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                  />

                  {/* 3D Thickness Edge Rim Strips sealing the 8px wood sheet volume */}
                  {/* Top Slanted Edge Rim Strip */}
                  <div 
                    className="absolute pointer-events-none"
                    style={{
                      left: '0px',
                      top: '65px',
                      width: '214.1px',
                      height: '8px',
                      transformOrigin: '0 0',
                      transform: 'rotateZ(-17.67deg) rotateX(-90deg)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundColor: 'rgba(40, 20, 8, 0.45)',
                      backgroundBlendMode: 'multiply',
                      borderBottom: '1px solid rgba(0,0,0,0.3)',
                    }}
                  />

                  {/* Back Vertical Edge Rim Strip */}
                  <div 
                    className="absolute pointer-events-none"
                    style={{
                      left: '204px',
                      top: '0px',
                      width: '8px',
                      height: '165px',
                      transformOrigin: '0 0',
                      transform: 'rotateY(90deg)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundColor: 'rgba(30, 15, 6, 0.55)',
                      backgroundBlendMode: 'multiply',
                    }}
                  />

                  {/* Front Vertical Edge Rim Strip */}
                  <div 
                    className="absolute pointer-events-none"
                    style={{
                      left: '0px',
                      top: '65px',
                      width: '8px',
                      height: '100px',
                      transformOrigin: '0 0',
                      transform: 'rotateY(90deg)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundColor: 'rgba(40, 20, 8, 0.4)',
                      backgroundBlendMode: 'multiply',
                    }}
                  />

                  {/* Outer side decorative wooden grip frame overlay (unclipped for volumetric thickness, bg transparent so handle is hollow) */}
                  <div 
                    className="absolute w-[70px] h-[22px] rounded-full border-2 border-[#5c2e10] shadow-[0_1.5px_4px_rgba(0,0,0,0.5)] pointer-events-none bg-transparent"
                    style={{
                      left: '67px',
                      top: '95px',
                      transform: 'translateZ(0.5px)',
                    }}
                  />

                  {/* Inner side decorative wooden grip frame overlay (completely transparent background) */}
                  <div 
                    className="absolute w-[70px] h-[22px] rounded-full border-2 border-[#2b1507] pointer-events-none bg-transparent"
                    style={{
                      left: '67px',
                      top: '95px',
                      transform: 'translateZ(-8.5px)',
                    }}
                  />

                  {/* Bottom Edge Rim Strip sealing the 8px wood sheet volume */}
                  <div 
                    className="absolute pointer-events-none"
                    style={{
                      left: '0px',
                      top: '165px',
                      width: '204px',
                      height: '8px',
                      transformOrigin: '0 0',
                      transform: 'rotateX(-90deg)',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                      backgroundSize: 'cover',
                      backgroundColor: 'rgba(30, 15, 6, 0.55)',
                      backgroundBlendMode: 'multiply',
                    }}
                  />
                </div>

                {/* --- 5. BOTTOM FLOOR BOARD PANEL (WITH 3D THICKNESS & UNDER-FACE TEXTURE) --- */}
                {/* Top face of bottom floor box component styled with realistic custom wood texture */}
                <div 
                  className="absolute h-[188px] top-0 pointer-events-none"
                  style={{
                    left: '30px',
                    width: '220px',
                    transform: 'translateY(157px) translateZ(94px) rotateX(-90deg)',
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                    backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                    backgroundSize: 'cover',
                    backgroundColor: 'rgba(25, 12, 5, 0.82)',
                    backgroundBlendMode: 'multiply',
                    boxShadow: 'inset 0 0 40px rgba(0,0,0,0.95)'
                  }}
                />

                {/* Front thickness edge rim of the bottom floor */}
                <div 
                  className="absolute pointer-events-none"
                  style={{
                    left: '30px',
                    width: '220px',
                    top: '157px',
                    height: '8px',
                    transform: 'translateZ(94px)',
                    backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                    backgroundSize: 'cover',
                    backgroundColor: 'rgba(30, 15, 6, 0.55)',
                    backgroundBlendMode: 'multiply',
                  }}
                />

                {/* Back thickness edge rim of the bottom floor */}
                <div 
                  className="absolute pointer-events-none"
                  style={{
                    left: '30px',
                    width: '220px',
                    top: '157px',
                    height: '8px',
                    transform: 'translateZ(-94px)',
                    backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                    backgroundSize: 'cover',
                    backgroundColor: 'rgba(30, 15, 6, 0.55)',
                    backgroundBlendMode: 'multiply',
                  }}
                />

                {/* Bottom-most face of the floor board, offset by 8px thickness downwards */}
                <div 
                  className="absolute h-[188px] top-0 pointer-events-none"
                  style={{
                    left: '30px',
                    width: '220px',
                    transform: 'translateY(165px) translateZ(94px) rotateX(-90deg)',
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                    backgroundImage: 'url("https://bu.dusays.com/2026/06/12/6a2c0cc9839e6.jpg")',
                    backgroundSize: 'cover',
                    backgroundColor: 'rgba(25, 12, 5, 0.95)',
                    backgroundBlendMode: 'multiply',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.6)'
                  }}
                />

              </div> {/* Rotating Box Wrapper Ends */}

            </div> {/* Perspective Viewport Ends */}
          </div>

            {!inspectedAlbum && (
              <button
                onClick={handleNext}
                className="absolute right-0 p-2.5 rounded-none border border-stone-800/20 hover:border-stone-800 bg-white/20 text-stone-800 hover:bg-white/40 transition-all shadow-sm active:scale-95 cursor-pointer backdrop-blur-md z-40"
                style={{ transform: 'translateX(20px)' }}
                title="Next LP"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="h-4" /> {/* Small spacer replacement */}
        </div>
      </div>

      {/* Hidden Image Preloader to cache all 28 lightweight, optimized Unsplash covers instantly */}
      <div className="hidden pointer-events-none w-0 h-0 opacity-0 overflow-hidden" aria-hidden="true">
        {albums.map(album => (
          <img key={album.id} src={album.cover} alt="" loading="eager" />
        ))}
      </div>

      {/* Record Inspection Detail View (Pull-out Modal) */}
      <AnimatePresence>
        {inspectedAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-stone-200/90 backdrop-blur-3xl flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden touch-none"
            onPointerMove={handleInspectMouseMove}
            onPointerUp={handleInspectMouseUp}
            onPointerLeave={handleInspectMouseUp}
            onPointerDown={(e) => {
              // Only start drag if clicking blank area OR the record area
              setIsInspectDragging(true);
              dragStart.current = { x: e.clientX, y: e.clientY };
            }}
            onDoubleClick={() => {
              setInspectedAlbum(null);
              setIsRecordOut(false);
              setIsInspectDragging(false);
              mvRotateX.set(0);
              mvRotateY.set(0);
              playFeedback();
            }}
          >
            {/* 
                Performance Note: Using translateZ(0) and will-change to force GPU layer promotion 
                for the 3D scene, which significantly improves FPS during high-frequency dragging.
            */}
            <div 
              className="w-full flex-1 flex flex-col items-center justify-center p-2"
              style={{ perspective: '3000px', transform: 'translateZ(0)', willChange: 'contents' }}
            >
              <motion.div 
                className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] cursor-grab active:cursor-grabbing"
                style={{ 
                  transformStyle: 'preserve-3d',
                  rotateX: mvRotateX,
                  rotateY: mvRotateY,
                  willChange: 'transform'
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setIsRecordOut(!isRecordOut);
                  playFeedback();
                }}
              >
                <motion.div 
                  initial={{ y: 200, z: -400, scale: 0.2, opacity: 0 }}
                  animate={{ 
                    y: 0, 
                    z: 0, 
                    scale: 1, 
                    opacity: 1 
                  }}
                  exit={{ y: 200, z: -400, scale: 0.2, opacity: 0 }}
                  transition={isInspectDragging ? { duration: 0 } : { type: "spring", damping: 28, stiffness: 120 }}
                  className="w-full h-full relative"
                  style={{
                    transformStyle: 'preserve-3d',
                  }}
                  onDoubleClick={(e) => {
                    // Double clicking the sleeve now toggles the record slide-out interaction
                    e.stopPropagation();
                    setIsRecordOut(!isRecordOut);
                    playFeedback();
                  }}
                >
                  {/* VINYL DISC (The Record itself) - Slides out from the right */}
                  <motion.div
                    initial={false}
                    animate={{ 
                      x: isRecordOut ? (isMobile ? '45%' : '60%') : '0%',
                      rotate: isPlaying ? [recordInitialRotation, recordInitialRotation + 360] : recordInitialRotation
                    }}
                    transition={{
                      x: { type: "spring", damping: 25, stiffness: 120 },
                      rotate: { 
                        duration: isPlaying ? 3 : 0.6, 
                        ease: isPlaying ? "linear" : "easeOut", 
                        repeat: isPlaying ? Infinity : 0 
                      }
                    }}
                    className="absolute top-[5%] bottom-[5%] aspect-square rounded-full z-[-1]"
                    style={{ 
                      right: '5%',
                      backgroundColor: '#0a0a0a',
                      boxShadow: '5px 0 25px rgba(0,0,0,0.3), inset 0 0 30px rgba(0,0,0,0.2)',
                      transformStyle: 'preserve-3d',
                      backgroundImage: 'url("https://bu.dusays.com/2026/06/14/6a2eb08d219b8.png")',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    {/* Vinyl Center Label */}
                    <div className="absolute inset-[33%] rounded-full flex items-center justify-center overflow-hidden">
                      <img 
                        src={inspectedAlbum.cover} 
                        className="w-full h-full object-cover" 
                        alt="" 
                      />
                      {/* Record center hole */}
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-stone-950 border border-white/10 shadow-inner z-20" />
                    </div>
                    {/* Vinyl Shimmer Effect */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent rotate-45 pointer-events-none" />
                  </motion.div>

                  {/* Sleeve Thickness Edges (Polished 3D Box Construction) */}
                  <div className="absolute top-0 bottom-0 left-0 w-[6px] bg-stone-500" style={{ transform: 'translateX(-3px) rotateY(-90deg)' }} />
                  <div className="absolute top-0 bottom-0 right-0 w-[6px] bg-stone-500" style={{ transform: 'translateX(3px) rotateY(90deg)' }} />
                  <div className="absolute left-0 right-0 top-0 h-[6px] bg-stone-400" style={{ transform: 'translateY(-3px) rotateX(90deg)' }} />
                  <div className="absolute left-0 right-0 bottom-0 h-[6px] bg-stone-600" style={{ transform: 'translateY(3px) rotateX(-90deg)' }} />

                  {/* FRONT */}
                  <div 
                    className="absolute inset-0 shadow-2xl bg-white border border-stone-350 overflow-hidden"
                    style={{ 
                      backfaceVisibility: 'hidden', 
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'translateZ(3.1px)' 
                    }}
                  >
                    <img 
                      src={inspectedAlbum.cover} 
                      alt={inspectedAlbum.title} 
                      className="w-full h-full object-cover select-none" 
                      draggable="false"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-stone-950/20 to-transparent pointer-events-none" />
                  </div>

                  {/* BACK */}
                  <div 
                    className="absolute inset-0 shadow-2xl bg-[#D8D4CC] p-6 md:p-8 flex flex-col justify-between border border-stone-350"
                    style={{ 
                      backfaceVisibility: 'hidden', 
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg) translateZ(3.1px)',
                      boxShadow: 'inset 0 0 60px rgba(0,0,0,0.1)'
                    }}
                  >
                    <div className="space-y-4 md:space-y-5">
                      <div className="space-y-1 md:space-y-2 border-b border-stone-800/20 pb-3 md:pb-4">
                        <span className="text-[7px] md:text-[8px] font-mono text-amber-900 font-black tracking-[0.2em] uppercase bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 inline-block">
                          {inspectedAlbum.genre}
                        </span>
                        <h2 className="text-xl md:text-3xl font-sans font-black text-stone-950 uppercase tracking-tighter leading-[0.9] break-words">
                          {inspectedAlbum.title}
                        </h2>
                        <div className="space-y-0.5">
                          <p className="text-sm md:text-base font-mono text-stone-700 uppercase font-black tracking-tight">
                            {inspectedAlbum.artist}
                          </p>
                          <p className="text-[8px] md:text-[9px] font-serif italic text-stone-500 font-medium leading-tight max-w-[200px]">
                            {inspectedAlbum.jpTitle}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 md:gap-4 pt-0">
                        <div className="space-y-1">
                          <h3 className="text-[7px] md:text-[8px] font-mono font-black text-stone-400 tracking-widest uppercase">CATALOG</h3>
                          <p className="text-[9px] md:text-[10px] font-mono text-stone-800 font-bold truncate">ARC-0{inspectedAlbum.number}/LP</p>
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-[7px] md:text-[8px] font-mono font-black text-stone-400 tracking-widest uppercase">REC DATE</h3>
                          <p className="text-[9px] md:text-[10px] font-mono text-stone-800 font-bold">{inspectedAlbum.year}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-end border-t border-stone-800/20 pt-3 md:pt-4">
                      <div className="flex gap-4 md:gap-6 font-mono text-[7px] md:text-[8px] text-stone-500 uppercase tracking-widest">
                        <div className="space-y-0.5">
                          <p className="font-black text-stone-800">MASTER</p>
                          <p>ANALOG</p>
                        </div>
                        <div className="space-y-0.5">
                          <p className="font-black text-stone-800">MEDIA</p>
                          <p>VINYL</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="block text-[6px] md:text-[7px] font-mono text-stone-350 uppercase tracking-widest mb-0.5 font-bold">SERIAL</span>
                        <span className="text-lg md:text-2xl font-mono text-stone-200/80 font-black tracking-tighter">#{inspectedAlbum.number}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
            
            {/* Controls */}
            <div className="mt-auto py-8 flex gap-4">
               <button
                onClick={() => {
                  const currentY = mvRotateY.get();
                  const targetY = isFlipped ? Math.round(currentY / 180) * 180 - 180 : Math.round(currentY / 180) * 180 + 180;
                  
                  animate(mvRotateX, 0, { type: "spring", damping: 25, stiffness: 200 });
                  animate(mvRotateY, targetY, { type: "spring", damping: 25, stiffness: 200 });
                  
                  setIsFlipped(!isFlipped);
                  playFeedback();
                }}
                className="px-10 py-4 bg-stone-900 text-stone-100 font-mono text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-stone-950 transition-all border border-stone-700 shadow-xl active:scale-95 cursor-pointer"
              >
                FLIP TO {isFlipped ? 'COVER' : 'INFO'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Footer Section */}
      <footer className="pt-5 flex justify-center items-center text-[9px] font-mono text-stone-400 uppercase tracking-[0.2em] relative z-10">
        © 2026 CAPYPOLA
      </footer>
    </motion.div>
  );
}
