/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';

interface PortfolioItem {
  id: number;
  category: 'airtouch' | 'total-blonde' | 'brunette' | 'care';
  badge: string;
  img: string;
  alt: string;
  title: string;
  subtitle: string;
  price: string;
  desc: string;
  formula: string;
  time: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 0,
    category: 'airtouch',
    badge: 'AirTouch',
    img: 'https://lh3.googleusercontent.com/d/1QCykXzMy1VRkYYFtW4xV5WcnMIZy8022',
    alt: 'Холодний перлинний AirTouch на довге волосся',
    title: 'Nordic Pearl AirTouch',
    subtitle: 'М’яка розтяжка від натурального кореня • 5 год',
    price: '5 200 ₴',
    desc: 'Створено плавний перехід від натурального русявого кореня до чистого перлинного блонду. Полотно захищене молекулярним комплексом K18.',
    formula: 'Wella Blondor + Redken Shades EQ 09V/09P',
    time: '5 годин',
  },
  {
    id: 1,
    category: 'total-blonde',
    badge: 'Тотал Блонд',
    img: 'https://lh3.googleusercontent.com/d/1NKscyLTHckKN6hmriIiW6vESDGFKa3u-',
    alt: 'Вершковий Тотал Блонд з реконструкцією K18',
    title: 'Creamy Silk Total Blonde',
    subtitle: 'Освітлення кореня + глянець Wella Illumina • 3.5 год',
    price: '3 900 ₴',
    desc: 'Корекція відрослого кореня з делікатним вирівнюванням фону освітлення та шовковим тонуванням у вершковий беж.',
    formula: 'Schwarzkopf BlondeMe + Igora Vibrance',
    time: '3.5 години',
  },
  {
    id: 2,
    category: 'brunette',
    badge: 'Контуринг & Брюнет',
    img: 'https://lh3.googleusercontent.com/d/15ZyPM40-wrOBebFTCdPiKn05od-rpczU',
    alt: 'Карамельний контуринг та сонячні відблиски',
    title: 'Espresso & Caramel Glaze',
    subtitle: 'Делікатний контуринг біля обличчя • 2.5 год',
    price: '2 900 ₴',
    desc: 'Освіження портретної зони м’якими карамельними пасмами, що підкреслюють риси обличчя, з глянсовим тонуванням довжини.',
    formula: 'Wella Illumina Color + Olaplex №1/№2',
    time: '2.5 години',
  },
  {
    id: 3,
    category: 'airtouch',
    badge: 'Шатуш / AirTouch',
    img: 'https://lh3.googleusercontent.com/d/1-o8vT5wOOMpuPHOACqS3I-C5gZ_Fm3uG',
    alt: 'Пісочний шатуш з ефектом вигорілого на сонці волосся',
    title: 'Champagne Sand Shatush',
    subtitle: 'Ефект природного вигорання пасм • 4.5 год',
    price: '4 600 ₴',
    desc: 'Теплий пісочно-шампанський перелив з ефектом вигорілого на сонці волосся. Ідеальний вибір для тих, хто хоче оновлювати колір раз на пів року.',
    formula: 'Redken Flash Lift + Shades EQ 09N/09G',
    time: '4.5 години',
  },
  {
    id: 4,
    category: 'care',
    badge: 'Реконструкція',
    img: 'https://lh3.googleusercontent.com/d/12O1PegSo11IpUfPR1wsM0zbE7LbR_8RR',
    alt: 'Глибока реконструкція волосся Tokio Inkarami у Житомирі',
    title: 'Liquid Glass Tokio Inkarami',
    subtitle: '5-етапне японське відновлення + укладка • 1.5 год',
    price: '2 100 ₴',
    desc: 'Глибока 5-етапна японська реконструкція пошкодженого блонду. Повертає пружність, щільність та дзеркальний блиск.',
    formula: 'Tokio Inkarami System + Браш укладка',
    time: '1.5 години',
  },
  {
    id: 5,
    category: 'brunette',
    badge: 'Контуринг & Брюнет',
    img: 'https://lh3.googleusercontent.com/d/1Qcv1hl7CjutPMVakBn_HxM47ek9Dl3g2',
    alt: 'Глибокий шоколадний глянець та камуфляж сивини',
    title: 'Velvet Mocha Glossing',
    subtitle: 'Глибокий глянець без затемнення кінців • 2 год',
    price: '2 400 ₴',
    desc: 'Глибоке тонування для брюнеток без провалювання у чорний колір. Надає волоссю доглянутого вигляду та живого переливу.',
    formula: 'Redken Shades EQ Gloss 05N + K18',
    time: '2 години',
  },
];

const LENGTH_OPTIONS = [
  { val: 'short', label: 'До плечей', sub: 'Каре / подовжене', mult: 0.85, time: -0.5 },
  { val: 'medium', label: 'До лопаток', sub: 'Середня довжина', mult: 1.0, time: 0 },
  { val: 'long', label: 'Нижче лопаток', sub: 'Довге волосся', mult: 1.2, time: 0.5 },
  { val: 'extralong', label: 'Екстра / Густе', sub: 'До талії або дуже густе', mult: 1.38, time: 1.0 },
] as const;

const HISTORY_OPTIONS = [
  { val: 'natural', label: 'Натуральне', sub: 'Раніше не фарбоване', add: 0, time: 0 },
  { val: 'colored', label: 'Раніше фарбоване', sub: 'Блонд, мелірування, тон', add: 400, time: 0.5 },
  { val: 'dark', label: 'Вихід з темного', sub: 'Чорний, каштан, хна', add: 1100, time: 1.5 },
] as const;

const TECH_OPTIONS = [
  { val: 'AirTouch / HandTouch', sub: 'Плавна розтяжка, корекція раз на 6 міс.', base: 4300, baseTime: 4.5 },
  { val: 'Шатуш / Балаяж', sub: 'Рельєфні сонячні відблиски', base: 3900, baseTime: 4.0 },
  { val: 'Тотал Блонд', sub: 'Рівний чистий блонд від кореня', base: 3300, baseTime: 3.5 },
  { val: 'Контуринг + Догляд K18', sub: 'Освіження кольору та глибокий блиск', base: 2600, baseTime: 2.5 },
] as const;

const PRICE_LIST = [
  {
    title: 'AirTouch / HandTouch (складне фарбування)',
    tag: 'Хіт студії',
    desc: 'Ювелірний видув пасм феном, м’яка розтяжка від натурального кореня, тонування Redken / Wella, молекулярний догляд K18 та укладка.',
    price: '3 800 – 6 500 ₴',
    duration: '4 – 6 год',
  },
  {
    title: 'Шатуш / Мікромелірування / Балаяж',
    desc: 'Створення рельєфних сонячних відблисків з природним переходом глибини кольору, захист Olaplex, тонування та укладка браш.',
    price: '3 400 – 5 800 ₴',
    duration: '3.5 – 5 год',
  },
  {
    title: 'Тотал Блонд (корінь + тонування по довжині)',
    desc: 'Делікатне освітлення прикореневої зони (до 3 см) без стиків і смуг, нейтралізація жовтизни та живлення полотна.',
    price: '2 800 – 4 500 ₴',
    duration: '3 – 4 год',
  },
  {
    title: 'Контуринг біля обличчя + тонування',
    desc: 'Освіження світлих пасм у портретній зоні та оновлення відтінку по всій довжині між основними корекціями AirTouch.',
    price: '2 200 – 3 200 ₴',
    duration: '2 – 2.5 год',
  },
  {
    title: 'Фарбування в один тон / камуфляж сивини',
    desc: 'Багатогранні, глибокі відтінки без ефекту «перуки» та затемнення кінчиків, 100% делікатне перекриття сивини.',
    price: '1 800 – 2 900 ₴',
    duration: '2 год',
  },
  {
    title: 'Реконструкція волосся K18 / Olaplex / Tokio Inkarami',
    desc: 'Глибоке відновлення пошкодженого, сухого або пористого волосся на молекулярному рівні з ефектом дзеркального шовку.',
    price: '1 400 – 2 400 ₴',
    duration: '1.5 год',
  },
  {
    title: 'Авторська жіноча стрижка + укладка браш',
    desc: 'Оформлення рівного густого зрізу, каскад або легка текстура біля обличчя з урахуванням форми голови та типу волосся.',
    price: '850 ₴',
    duration: '1 год',
  },
];

const LOGO_URL = 'https://lh3.googleusercontent.com/d/1vIEvlPEHEcYEtg-NDQmbHkrqf18zewkm';

export default function App() {
  // Preloader & Hero reveal state
  const [preloaderPercent, setPreloaderPercent] = useState(0);
  const [preloaderHidden, setPreloaderHidden] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  // Scroll state for top header backdrop (подложка)
  const [isScrolled, setIsScrolled] = useState(false);

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Custom cursor state (desktop pointer: fine)
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [cursorLabel, setCursorLabel] = useState('');
  const [cursorExpanded, setCursorExpanded] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  // Before / After Slider state
  const baSliderRef = useRef<HTMLDivElement | null>(null);
  const [baPosition, setBaPosition] = useState(50);
  const [baWidth, setBaWidth] = useState<number | undefined>(undefined);
  const isDraggingBARef = useRef(false);

  // Portfolio filter & Lightbox state
  const [activeFilter, setActiveFilter] = useState<'all' | PortfolioItem['category']>('all');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  // Calculator state
  const [calcLengthIdx, setCalcLengthIdx] = useState(1);
  const [calcHistoryIdx, setCalcHistoryIdx] = useState(0);
  const [calcTechIdx, setCalcTechIdx] = useState(0);

  // Booking Modal state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [clientService, setClientService] = useState('');

  // 1. Preloader animation & Hero reveal
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setPreloaderPercent(100);
      setPreloaderHidden(true);
      setHeroVisible(true);
      return;
    }

    const duration = 2200;
    const startTime = performance.now();
    let rafId = 0;

    const updatePreloader = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentPercent = Math.floor(easedProgress * 100);
      setPreloaderPercent(currentPercent);

      if (progress < 1) {
        rafId = requestAnimationFrame(updatePreloader);
      } else {
        setPreloaderPercent(100);
        setTimeout(() => {
          setPreloaderHidden(true);
          setTimeout(() => {
            setHeroVisible(true);
          }, 650);
        }, 550);
      }
    };

    rafId = requestAnimationFrame(updatePreloader);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // 2. Scroll listener for top menu backdrop ("подложка")
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 3. Desktop magnetic cursor
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      setCursorVisible(true);
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null;
      if (target) {
        const label = target.getAttribute('data-cursor') || '';
        setCursorLabel(label);
        setCursorExpanded(true);
      } else {
        setCursorLabel('');
        setCursorExpanded(false);
      }
    };

    const handleMouseLeave = () => {
      setCursorVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // 4. Scroll Reveal IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal-up');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeFilter]);

  // 5. Before/After Slider image width sync & drag handlers
  useEffect(() => {
    const syncWidth = () => {
      if (baSliderRef.current) {
        setBaWidth(baSliderRef.current.offsetWidth);
      }
    };
    syncWidth();

    const resizeObserver = new ResizeObserver(syncWidth);
    if (baSliderRef.current) {
      resizeObserver.observe(baSliderRef.current);
    }
    window.addEventListener('resize', syncWidth);

    const handleWindowMouseUp = () => {
      isDraggingBARef.current = false;
    };
    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!isDraggingBARef.current || !baSliderRef.current) return;
      const rect = baSliderRef.current.getBoundingClientRect();
      const pos = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
      setBaPosition(pos);
    };
    const handleWindowTouchMove = (e: TouchEvent) => {
      if (!isDraggingBARef.current || !baSliderRef.current || !e.touches[0]) return;
      const rect = baSliderRef.current.getBoundingClientRect();
      const pos = Math.max(5, Math.min(95, ((e.touches[0].clientX - rect.left) / rect.width) * 100));
      setBaPosition(pos);
    };

    window.addEventListener('mouseup', handleWindowMouseUp);
    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('touchend', handleWindowMouseUp);
    window.addEventListener('touchmove', handleWindowTouchMove, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', syncWidth);
      window.removeEventListener('mouseup', handleWindowMouseUp);
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('touchend', handleWindowMouseUp);
      window.removeEventListener('touchmove', handleWindowTouchMove);
    };
  }, []);

  const updateBASliderFromClientX = (clientX: number) => {
    if (!baSliderRef.current) return;
    const rect = baSliderRef.current.getBoundingClientRect();
    const pos = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setBaPosition(pos);
  };

  // Calculator math
  const selectedLength = LENGTH_OPTIONS[calcLengthIdx];
  const selectedHistory = HISTORY_OPTIONS[calcHistoryIdx];
  const selectedTech = TECH_OPTIONS[calcTechIdx];

  const rawPrice = Math.round((selectedTech.base * selectedLength.mult + selectedHistory.add) / 100) * 100;
  const minPrice = rawPrice - 200;
  const maxPrice = rawPrice + 300;
  const totalTime = Math.max(1.5, selectedTech.baseTime + selectedLength.time + selectedHistory.time);
  const priceText = `${minPrice.toLocaleString('uk-UA')} – ${maxPrice.toLocaleString('uk-UA')} ₴`;

  // Filtered portfolio items
  const filteredPortfolio =
    activeFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  const openBookingModal = (prefillService = '') => {
    setBookingSuccess(false);
    if (prefillService) {
      setClientService(prefillService);
    }
    setBookingModalOpen(true);
    setMobileMenuOpen(false);
  };

  const closeBookingModal = () => {
    setBookingModalOpen(false);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientContact.trim()) return;
    setBookingSuccess(true);
  };

  const bookFromCalculator = () => {
    const summary = `Розрахунок: ${selectedTech.val} | Довжина: ${selectedLength.label} | База: ${selectedHistory.label} (${priceText})`;
    openBookingModal(summary);
  };

  return (
    <div className="bg-[#F9F8F3] text-[#141413] selection:bg-champagne selection:text-espresso min-h-screen">
      {/* Текстурна вуаль */}
      <div className="grain-overlay" />

      {/* Кастомний курсор (Desktop) */}
      <div
        id="custom-cursor"
        ref={cursorRef}
        className={`hidden md:flex ${cursorExpanded ? 'cursor-expanded' : ''}`}
        style={{ opacity: cursorVisible ? 1 : 0 }}
      >
        <span id="cursor-label">{cursorLabel}</span>
      </div>

      {/* ===================================================================== */}
      {/* PRELOADER (Вступна шторка)                                            */}
      {/* ===================================================================== */}
      <div
        id="preloader"
        className="fixed inset-0 z-[100] bg-[#141210] text-alabaster flex flex-col justify-between p-8 md:p-14 transition-all duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
        style={{
          transform: preloaderHidden ? 'translateY(-100%)' : 'translateY(0)',
          opacity: preloaderHidden ? 0.96 : 1,
          pointerEvents: preloaderHidden ? 'none' : 'auto',
        }}
        aria-hidden={preloaderHidden}
      >
        <div className="flex justify-between items-center text-[11px] tracking-[0.28em] uppercase text-taupe">
          <span>ZAKHARCHUK.HAIR</span>
          <span>Житомир • Україна</span>
        </div>

        <div className="text-center my-auto flex flex-col items-center preloader-brand-reveal">
          <img
            src={LOGO_URL}
            alt="ZAKHARCHUK.HAIR Логотип"
            referrerPolicy="no-referrer"
            className="h-44 sm:h-52 md:h-64 w-auto object-contain bg-transparent mb-6 brightness-110 contrast-110 mix-blend-screen"
          />
          <p className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-champagne mb-3">
            Haute Coiffure & Color
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-light tracking-wide italic">
            Софія Захарчук
          </h2>
        </div>

        <div className="flex justify-between items-end border-t border-white/10 pt-5">
          <span className="text-[10px] tracking-[0.25em] uppercase text-taupe">
            Естетика здорового блонду
          </span>
          <div className="font-editorial text-4xl md:text-6xl font-light text-champagne tabular-nums">
            {preloaderPercent}%
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* НАВІГАЦІЙНА ПАНЕЛЬ (Glassmorphism Header з підкладкою при скролі)     */}
      {/* ===================================================================== */}
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 ${
          isScrolled
            ? 'header-scrolled py-2.5 lg:py-3 lg:bg-[#F9F8F3]/92 lg:backdrop-blur-md lg:border-b lg:border-espresso/10 lg:shadow-[0_10px_32px_rgba(22,19,17,0.08)] bg-[#F9F8F3]/92 backdrop-blur-md border-b border-espresso/10 shadow-[0_6px_24px_rgba(22,19,17,0.06)]'
            : 'py-4 md:py-5 bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-6">
          {/* Логотип бренду */}
          <a href="#top" className="group flex items-center gap-3.5 shrink-0" data-cursor="НА ГОЛОВНУ">
            <img
              src={LOGO_URL}
              alt="ZAKHARCHUK.HAIR"
              referrerPolicy="no-referrer"
              className="brand-logo-light"
            />
            <div className="flex flex-col">
              <span className="font-editorial text-xl sm:text-2xl md:text-[26px] tracking-[0.08em] font-medium leading-none whitespace-nowrap">
                ZAKHARCHUK<span className="text-champagne">.</span>HAIR
              </span>
              <span className="text-[9px] tracking-[0.32em] uppercase text-taupe mt-1 whitespace-nowrap">
                Житомир • Приватна студія
              </span>
            </div>
          </a>

          {/* Десктопне меню */}
          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10 text-[11px] tracking-[0.22em] uppercase font-medium">
            <a href="#about" className="nav-link hover:text-champagne transition-colors whitespace-nowrap shrink-0">
              Філософія
            </a>
            <a href="#transformation" className="nav-link hover:text-champagne transition-colors whitespace-nowrap shrink-0">
              До / Після
            </a>
            <a href="#portfolio" className="nav-link hover:text-champagne transition-colors whitespace-nowrap shrink-0">
              Портфоліо
            </a>
            <a href="#calculator" className="nav-link hover:text-champagne transition-colors whitespace-nowrap shrink-0">
              Калькулятор
            </a>
            <a href="#prices" className="nav-link hover:text-champagne transition-colors whitespace-nowrap shrink-0">
              Прайс 2026
            </a>
            <a href="#studio" className="nav-link hover:text-champagne transition-colors whitespace-nowrap shrink-0">
              Студія
            </a>
          </nav>

          {/* Кнопка швидкого запису + мобільний бургер */}
          <div className="flex items-center space-x-3 shrink-0">
            <button
              type="button"
              onClick={() => openBookingModal()}
              data-cursor="ЗАПИСАТИСЬ"
              className="hidden sm:inline-flex items-center gap-3 px-6 py-3 rounded-full bg-espresso text-alabaster text-[11px] tracking-[0.2em] uppercase hover:bg-champagne hover:text-espresso transition-all duration-300 shadow-lg shadow-espresso/10 whitespace-nowrap shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
              <span>Записатись</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Меню"
              className="lg:hidden p-3 rounded-full border border-espresso/15 text-espresso hover:border-champagne transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Повноекранне мобільне меню */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] bg-espresso text-alabaster flex flex-col justify-between p-8 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3.5">
            <img
              src={LOGO_URL}
              alt="ZAKHARCHUK.HAIR"
              referrerPolicy="no-referrer"
              className="brand-logo-dark h-20 w-auto bg-transparent"
            />
            <span className="font-editorial text-2xl tracking-wider">
              ZAKHARCHUK<span className="text-champagne">.</span>HAIR
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Закрити меню"
            className="p-3 rounded-full border border-white/15 text-alabaster"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col space-y-5 font-editorial text-3xl sm:text-4xl font-light">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link py-1 hover:text-champagne transition-colors"
          >
            01. Філософія майстра
          </a>
          <a
            href="#transformation"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link py-1 hover:text-champagne transition-colors"
          >
            02. До та Після
          </a>
          <a
            href="#portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link py-1 hover:text-champagne transition-colors"
          >
            03. Колекція робіт
          </a>
          <a
            href="#calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link py-1 hover:text-champagne transition-colors"
          >
            04. Розрахунок вартості
          </a>
          <a
            href="#prices"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link py-1 hover:text-champagne transition-colors"
          >
            05. Актуальний прайс
          </a>
          <a
            href="#studio"
            onClick={() => setMobileMenuOpen(false)}
            className="mobile-nav-link py-1 hover:text-champagne transition-colors"
          >
            06. Локація в Житомирі
          </a>
        </nav>

        <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="w-full py-4 rounded-full bg-champagne text-espresso text-xs font-semibold tracking-[0.22em] uppercase"
          >
            Записатись онлайн
          </button>
          <p className="text-[10px] tracking-[0.24em] uppercase text-taupe text-center">
            м. Житомир • вул. Київська
          </p>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* HERO SECTION (Перший екран — обкладинка Vogue)                        */}
      {/* ===================================================================== */}
      <section
        id="top"
        className="relative min-h-screen pt-32 md:pt-36 pb-14 px-6 md:px-12 flex flex-col justify-between overflow-hidden"
      >
        <div className="absolute top-1/4 -right-32 w-[480px] h-[480px] rounded-full bg-champagne/10 blur-[120px] pointer-events-none" />

        <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto">
          {/* Ліва колонка */}
          <div className="lg:col-span-7 z-10 pt-2 lg:pt-0">
            <div
              className={`hero-reveal inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-espresso/15 bg-white/40 backdrop-blur-sm mb-6 ${
                heroVisible ? 'hero-visible' : ''
              }`}
              style={{ transitionDelay: '0.1s' }}
            >
              <span className="w-2 h-2 rounded-full bg-champagne" />
              <span className="text-[10px] tracking-[0.26em] uppercase font-medium text-espresso/80">
                Топ-колорист Житомира • Приватний прийом 1-на-1
              </span>
            </div>

            <h1
              className={`hero-reveal font-editorial text-5xl sm:text-7xl xl:text-[88px] font-light leading-[0.96] tracking-[-0.02em] text-espresso mb-7 ${
                heroVisible ? 'hero-visible' : ''
              }`}
              style={{ transitionDelay: '0.3s' }}
            >
              Мистецтво <br />
              <span className="italic font-normal text-champagne">дорогого блонду</span> <br />
              та шовку волосся
            </h1>

            <p
              className={`hero-reveal text-sm sm:text-base text-taupe font-light leading-relaxed max-w-xl mb-9 ${
                heroVisible ? 'hero-visible' : ''
              }`}
              style={{ transitionDelay: '0.5s' }}
            >
              Я — <strong className="font-medium text-espresso">Софія Захарчук</strong>. Створюю бездоганні, плавні
              переходи кольору в техніках <span className="text-espresso">AirTouch, HandTouch та Шатуш</span>, які
              відростають непомітно до 8 місяців і зберігають дзеркальну якість кожного пасма.
            </p>

            <div
              className={`hero-reveal flex flex-wrap items-center gap-4 sm:gap-6 ${
                heroVisible ? 'hero-visible' : ''
              }`}
              style={{ transitionDelay: '0.7s' }}
            >
              <button
                type="button"
                onClick={() => openBookingModal()}
                data-cursor="ЗАПИСАТИСЬ"
                className="px-8 py-4 rounded-full bg-espresso text-alabaster text-xs tracking-[0.22em] uppercase font-medium hover:bg-champagne hover:text-espresso transition-all duration-300 shadow-xl shadow-espresso/15"
              >
                Забронювати візит
              </button>
              <a
                href="#calculator"
                data-cursor="РОЗРАХУНОК"
                className="px-7 py-4 rounded-full border border-espresso/25 text-espresso text-xs tracking-[0.22em] uppercase font-medium hover:border-espresso hover:bg-espresso/5 transition-all duration-300"
              >
                Розрахувати вартість
              </a>
            </div>

            {/* Ключові цифри довіри */}
            <div
              className={`hero-reveal grid grid-cols-3 gap-6 max-w-lg mt-12 pt-8 border-t border-espresso/10 ${
                heroVisible ? 'hero-visible' : ''
              }`}
              style={{ transitionDelay: '0.9s' }}
            >
              <div>
                <p className="font-editorial text-3xl sm:text-4xl font-normal text-espresso tabular-nums">7+ років</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-taupe mt-1">Досвіду в колористиці</p>
              </div>
              <div>
                <p className="font-editorial text-3xl sm:text-4xl font-normal text-espresso tabular-nums">940+</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-taupe mt-1">Задоволених клієнток</p>
              </div>
              <div>
                <p className="font-editorial text-3xl sm:text-4xl font-normal text-champagne tabular-nums">100%</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-taupe mt-1">Захист K18 & Olaplex</p>
              </div>
            </div>
          </div>

          {/* Права колонка: Головне Editorial Фото */}
          <div
            className={`lg:col-span-5 relative hero-photo-reveal ${heroVisible ? 'hero-visible' : ''}`}
            style={{ transitionDelay: '0.4s' }}
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-3 rounded-[2rem] border border-champagne/40 translate-x-3 translate-y-3 pointer-events-none hidden sm:block" />

              <div
                className="editorial-img-wrap rounded-[2rem] aspect-[3/4] shadow-2xl shadow-espresso/20"
                data-cursor="КОЛЕКЦІЯ"
              >
                <img
                  src="https://lh3.googleusercontent.com/d/1NrPLy_48Y-kTNnCzmL-NPP4yfAlLuc3q"
                  alt="Signature Look 2026 — Розкішне фарбування блонд від Софії Захарчук у Житомирі"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-alabaster">
                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-champagneLight">Signature Look 2026</p>
                    <p className="font-editorial text-2xl italic">Перлинний AirTouch + K18</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[10px] tracking-widest uppercase">
                    Житомир
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 absolute -left-10 top-12 bg-alabaster/95 backdrop-blur-md border border-espresso/10 px-5 py-3.5 rounded-2xl shadow-xl">
                <div className="w-10 h-10 rounded-full bg-champagne/20 flex items-center justify-center text-champagne">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium text-espresso">Без конвеєра</p>
                  <p className="text-[11px] text-taupe">Увага тільки вам</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* КІНЕТИЧНИЙ БІЖУЧИЙ РЯДОК (Marquee Ticker)                             */}
      {/* ===================================================================== */}
      <div className="bg-espresso text-alabaster py-4 border-y border-champagne/25 overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center space-x-8 mx-4 text-xs tracking-[0.32em] uppercase font-light">
              <span>AIRTOUCH</span>
              <span className="text-champagne">✦</span>
              <span>HANDTOUCH</span>
              <span className="text-champagne">✦</span>
              <span>SHATUSH & BALAYAGE</span>
              <span className="text-champagne">✦</span>
              <span>БЛОНД БЕЗ ЖОВТИЗНИ</span>
              <span className="text-champagne">✦</span>
              <span>ЖИТОМИР</span>
              <span className="text-champagne">✦</span>
              <span>РЕКОНСТРУКЦІЯ K18 & OLAPLEX</span>
              <span className="text-champagne">✦</span>
              <span>WELLA ILLUMINA • REDKEN SHADES EQ</span>
              <span className="text-champagne">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* СЕКЦІЯ ПРО МАЙСТРА / ФІЛОСОФІЯ                                        */}
      {/* ===================================================================== */}
      <section id="about" className="scroll-mt-24 py-24 md:py-32 px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 reveal-up">
            <div className="editorial-img-wrap rounded-[2rem] aspect-[4/5] shadow-xl">
              <img
                src="https://lh3.googleusercontent.com/d/1FYwFvx5-5JBVzSnDGxXFwXdIfWTj5-7m"
                alt="Софія Захарчук — приватний колорист парикмахер у Житомирі"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 reveal-up">
            <p className="text-[11px] tracking-[0.3em] uppercase text-champagne font-medium mb-4">
              01. Філософія роботи
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08] mb-8">
              Фарбування, після якого волосся виглядає{' '}
              <span className="italic text-champagne">краще, ніж до нього</span>
            </h2>

            <div className="space-y-5 text-taupe font-light text-sm sm:text-base leading-relaxed mb-10">
              <p>
                Більшість дівчат бояться освітлення через ризик отримати сухі кінчики або жовтий підтон за два тижні.
                Моя головна спеціалізація —{' '}
                <strong className="font-medium text-espresso">інтелектуальна колористика</strong>, де на першому місці
                стоїть цілісність дисульфідних зв’язків волосся.
              </p>
              <p>
                Перед кожним фарбуванням я проводжу діагностику структури полотна, підбираю індивідуальний коктейль
                амінокислот та працюю виключно на люксових барвниках{' '}
                <span className="text-espresso">Redken Shades EQ, Wella Illumina Color та Schwarzkopf Igora Vibrance</span>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-espresso/10">
              <div className="p-5 rounded-2xl bg-sand/50">
                <span className="font-editorial text-2xl text-champagne italic">01.</span>
                <h3 className="text-xs tracking-[0.16em] uppercase font-semibold mt-2 mb-2">Плавне відростання</h3>
                <p className="text-xs text-taupe leading-relaxed">
                  Жодних різких меж біля кореня — корекція потрібна лише раз на 5–8 місяців.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-sand/50">
                <span className="font-editorial text-2xl text-champagne italic">02.</span>
                <h3 className="text-xs tracking-[0.16em] uppercase font-semibold mt-2 mb-2">Точний прогноз</h3>
                <p className="text-xs text-taupe leading-relaxed">
                  Ви знаєте фінальну вартість та відтінок ще до початку нанесення суміші.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-sand/50">
                <span className="font-editorial text-2xl text-champagne italic">03.</span>
                <h3 className="text-xs tracking-[0.16em] uppercase font-semibold mt-2 mb-2">Приватний комфорт</h3>
                <p className="text-xs text-taupe leading-relaxed">
                  Затишна студія в Житомирі, запашна кава, тиша та жодного поспіху.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ІНТЕРАКТИВНИЙ СЛАЙДЕР ДО / ПІСЛЯ (Before & After Comparison)          */}
      {/* ===================================================================== */}
      <section id="transformation" className="scroll-mt-24 py-24 bg-espresso text-alabaster px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 reveal-up">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-champagne mb-3">
                02. Реальний кейс перевтілення
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-tight">
                Магія чистого <span className="italic text-champagne">AirTouch</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-taupe max-w-md font-light leading-relaxed">
              Потягніть повзунок вліво або вправо, щоб побачити виправлення невдалого домашнього фарбування з теплим
              рудим пігментом у чистий, сяючий перлинний блонд.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center reveal-up">
            {/* Інтерактивний контейнер порівняння */}
            <div className="lg:col-span-8">
              <div
                id="ba-slider"
                ref={baSliderRef}
                onMouseDown={(e) => {
                  isDraggingBARef.current = true;
                  updateBASliderFromClientX(e.clientX);
                }}
                onTouchStart={(e) => {
                  isDraggingBARef.current = true;
                  if (e.touches[0]) updateBASliderFromClientX(e.touches[0].clientX);
                }}
                className="ba-container rounded-[2rem] aspect-[4/3] sm:aspect-[16/10] w-full shadow-2xl border border-white/10 cursor-ew-resize"
                data-cursor="ТЯГНІТЬ"
              >
                {/* ПІСЛЯ */}
                <img
                  src="https://lh3.googleusercontent.com/d/1n2eVibsfJ5PcBdzUaduKDDzQNugIWbG4"
                  alt="Результат після фарбування AirTouch"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                  draggable={false}
                />
                <span className="absolute top-5 right-5 z-10 px-4 py-1.5 rounded-full bg-espresso/80 backdrop-blur-md border border-champagne/40 text-[10px] tracking-[0.22em] uppercase text-champagne">
                  Після • AirTouch + Redken
                </span>

                {/* ДО */}
                <div id="ba-before-wrap" className="ba-after-wrapper" style={{ width: `${baPosition}%` }}>
                  <img
                    id="ba-before-img"
                    src="https://lh3.googleusercontent.com/d/1e89LQs9-5-kvLmLBx1vDcumqSkDuTN9u"
                    alt="Волосся до корекції кольору"
                    referrerPolicy="no-referrer"
                    className="h-full max-w-none object-cover object-center"
                    style={{ width: baWidth ? `${baWidth}px` : '100%' }}
                    draggable={false}
                  />
                  <span className="absolute top-5 left-5 z-10 px-4 py-1.5 rounded-full bg-espresso/80 backdrop-blur-md border border-white/15 text-[10px] tracking-[0.22em] uppercase text-alabaster/80">
                    До • До корекції кольору
                  </span>
                </div>

                {/* Ручка перетягування */}
                <div id="ba-handle" className="ba-handle" style={{ left: `${baPosition}%` }}>
                  <svg className="w-5 h-5 text-champagne" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 9l-4 3 4 3m8-6l4 3-4 3" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Картка деталей кейсу */}
            <div className="lg:col-span-4 bg-white/[0.03] border border-white/10 rounded-[2rem] p-7 sm:p-9">
              <span className="text-[10px] tracking-[0.25em] uppercase text-champagne">Деталі протоколу</span>
              <h3 className="font-editorial text-3xl font-light mt-2 mb-6">Вихід із теплого побутового барвника</h3>

              <ul className="space-y-4 text-xs sm:text-sm border-y border-white/10 py-6 mb-6">
                <li className="flex justify-between gap-4">
                  <span className="text-taupe">Техніка:</span>
                  <span className="text-alabaster font-medium text-right">AirTouch 30% видуву</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="text-taupe">Тонування:</span>
                  <span className="text-alabaster font-medium text-right">Redken Shades EQ 09V + 09P</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="text-taupe">Захист полотна:</span>
                  <span className="text-alabaster font-medium text-right">Молекулярний спрей K18</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="text-taupe">Час роботи:</span>
                  <span className="text-alabaster font-medium text-right">5 годин 20 хвилин</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="text-taupe">Вартість кейсу:</span>
                  <span className="text-champagne font-semibold tabular-nums">5 400 ₴</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => openBookingModal('Консультація за кейсом AirTouch (як у прикладі До/Після)')}
                className="w-full py-4 rounded-full bg-champagne text-espresso text-xs font-medium tracking-[0.2em] uppercase hover:bg-champagneLight transition-colors"
              >
                Хочу такий результат
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ПОРТФОЛІО / EDITORIAL LOOKBOOK З ФІЛЬТРАМИ ТА LIGHTBOX                */}
      {/* ===================================================================== */}
      <section id="portfolio" className="scroll-mt-24 py-24 md:py-32 px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8 reveal-up">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-champagne font-medium mb-3">
              03. Колекція робіт
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-tight">
              Обрані роботи <span className="italic">студії</span>
            </h2>
          </div>

          {/* Фільтри категорій */}
          <div className="flex flex-wrap gap-2.5" id="portfolio-filters">
            {(
              [
                { id: 'all', label: 'Усі роботи' },
                { id: 'airtouch', label: 'AirTouch' },
                { id: 'total-blonde', label: 'Тотал Блонд' },
                { id: 'brunette', label: 'Контуринг & Брюнет' },
                { id: 'care', label: 'Реконструкція' },
              ] as const
            ).map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-[11px] tracking-[0.18em] uppercase transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-espresso text-alabaster'
                      : 'border border-espresso/20 text-espresso hover:border-espresso'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Асиметрична галерея робіт */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="portfolio-grid">
          {filteredPortfolio.map((item, idx) => (
            <article
              key={item.id}
              className={`portfolio-item group reveal-up is-visible cursor-interactive ${
                idx % 3 === 1 ? 'lg:mt-10' : ''
              }`}
              data-cursor="ДИВИТИСЬ"
              onClick={() => setLightboxItem(item)}
            >
              <div className="editorial-img-wrap rounded-[1.75rem] aspect-[3/4] mb-4">
                <img
                  src={item.img}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-alabaster/90 backdrop-blur-sm text-[10px] tracking-[0.2em] uppercase text-espresso">
                  {item.badge}
                </div>
              </div>
              <div className="flex justify-between items-start px-1 gap-3">
                <div>
                  <h3 className="font-editorial text-2xl font-normal group-hover:text-champagne transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-taupe mt-0.5">{item.subtitle}</p>
                </div>
                <span className="text-xs font-medium tracking-wider text-espresso whitespace-nowrap tabular-nums">
                  {item.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ІНТЕРАКТИВНИЙ КАЛЬКУЛЯТОР ВАРТОСТІ ТА ЧАСУ (Smart Estimator)          */}
      {/* ===================================================================== */}
      <section id="calculator" className="scroll-mt-24 py-24 px-6 md:px-12 bg-sand/70 border-y border-espresso/10">
        <div className="max-w-[1320px] mx-auto reveal-up">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] tracking-[0.3em] uppercase text-champagne font-medium mb-3">
              04. Прозорий розрахунок
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-tight mb-4">
              Дізнайтесь вартість та час <span className="italic">вашого візиту</span>
            </h2>
            <p className="text-xs sm:text-sm text-taupe font-light">
              Оберіть параметри вашого волосся — система розрахує орієнтовний бюджет у гривнях (включаючи матеріали,
              тонування та захист K18).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-alabaster rounded-[2.25rem] p-6 sm:p-10 md:p-12 shadow-xl shadow-espresso/5 border border-espresso/10">
            {/* Ліва частина: Вибір опцій */}
            <div className="lg:col-span-7 space-y-8">
              {/* Крок 1: Довжина */}
              <div>
                <label className="block text-[11px] tracking-[0.22em] uppercase font-semibold text-espresso mb-3.5">
                  1. Довжина вашого волосся
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {LENGTH_OPTIONS.map((opt, idx) => {
                    const active = calcLengthIdx === idx;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setCalcLengthIdx(idx)}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          active
                            ? 'border-espresso bg-espresso text-alabaster'
                            : 'border-espresso/15 hover:border-champagne'
                        }`}
                      >
                        <span className="block text-xs font-medium">{opt.label}</span>
                        <span
                          className={`block text-[10px] mt-0.5 ${active ? 'text-champagneLight' : 'text-taupe'}`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Крок 2: База / Історія волосся */}
              <div>
                <label className="block text-[11px] tracking-[0.22em] uppercase font-semibold text-espresso mb-3.5">
                  2. Поточний стан та історія волосся
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {HISTORY_OPTIONS.map((opt, idx) => {
                    const active = calcHistoryIdx === idx;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setCalcHistoryIdx(idx)}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          active
                            ? 'border-espresso bg-espresso text-alabaster'
                            : 'border-espresso/15 hover:border-champagne'
                        }`}
                      >
                        <span className="block text-xs font-medium">{opt.label}</span>
                        <span
                          className={`block text-[10px] mt-1 ${active ? 'text-champagneLight' : 'text-taupe'}`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Крок 3: Бажана техніка */}
              <div>
                <label className="block text-[11px] tracking-[0.22em] uppercase font-semibold text-espresso mb-3.5">
                  3. Бажана техніка або процедура
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TECH_OPTIONS.map((opt, idx) => {
                    const active = calcTechIdx === idx;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setCalcTechIdx(idx)}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          active
                            ? 'border-espresso bg-espresso text-alabaster'
                            : 'border-espresso/15 hover:border-champagne'
                        }`}
                      >
                        <span className="block text-xs font-medium">{opt.val}</span>
                        <span
                          className={`block text-[10px] mt-1 ${active ? 'text-champagneLight' : 'text-taupe'}`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Права частина: Підсумкова картка розрахунку */}
            <div className="lg:col-span-5 bg-espresso text-alabaster rounded-[1.75rem] p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-champagne/15 blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-champagne">
                    Ваш персональний розрахунок
                  </span>
                  <span className="text-[10px] tracking-widest uppercase text-taupe">Прайс 2026</span>
                </div>

                <p className="text-xs text-taupe uppercase tracking-wider mb-1">Орієнтовна вартість:</p>
                <div
                  className="font-editorial text-4xl sm:text-5xl text-champagne font-normal mb-6 tabular-nums"
                  id="calc-price-display"
                >
                  {priceText}
                </div>

                <div className="space-y-3 text-xs border-t border-white/10 pt-5 mb-8">
                  <div className="flex justify-between">
                    <span className="text-taupe">Орієнтовний час у кріслі:</span>
                    <span className="text-alabaster font-medium tabular-nums" id="calc-time-display">
                      ~ {totalTime} год
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-taupe">Преміум-захист K18 / Olaplex:</span>
                    <span className="text-champagneLight">Включено у вартість</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-taupe">Тонування та укладка браш:</span>
                    <span className="text-champagneLight">Включено у вартість</span>
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={bookFromCalculator}
                  className="w-full py-4 rounded-full bg-champagne text-espresso text-xs font-semibold tracking-[0.2em] uppercase hover:bg-champagneLight transition-all shadow-lg"
                >
                  Записатись з цим розрахунком
                </button>
                <p className="text-[10px] text-taupe text-center mt-3 leading-relaxed">
                  * Точна сума фіксується після огляду густоти волосся або фото в Direct / Telegram.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* АКТУАЛЬНИЙ ПРАЙС-ЛИСТ ЖИТОМИР 2026                                    */}
      {/* ===================================================================== */}
      <section id="prices" className="scroll-mt-24 py-24 md:py-32 px-6 md:px-12 max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 reveal-up">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-champagne font-medium mb-3">
              05. Послуги та ціни
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-tight">
              Актуальний прайс <span className="italic text-champagne">2026</span>
            </h2>
          </div>
          <p className="text-xs text-taupe max-w-sm leading-relaxed">
            Усі складні фарбування виконуються за системою «All Inclusive»: освітлення, преміум-захист, тонування,
            реконструкція ліпідного шару та салонна укладка.
          </p>
        </div>

        <div className="divide-y divide-espresso/12 border-y border-espresso/12 reveal-up">
          {PRICE_LIST.map((row) => (
            <div
              key={row.title}
              className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:bg-sand/30 px-4 rounded-2xl transition-colors"
            >
              <div className="max-w-xl">
                <div className="flex items-center gap-3">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-normal group-hover:text-champagne transition-colors">
                    {row.title}
                  </h3>
                  {row.tag && (
                    <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-champagne/15 text-champagne text-[9px] tracking-widest uppercase font-semibold">
                      {row.tag}
                    </span>
                  )}
                </div>
                <p className="text-xs text-taupe mt-1.5 leading-relaxed">{row.desc}</p>
              </div>
              <div className="flex sm:flex-col items-baseline sm:items-end justify-between shrink-0">
                <span className="font-editorial text-2xl sm:text-3xl font-medium text-espresso tabular-nums">
                  {row.price}
                </span>
                <span className="text-[11px] text-taupe tracking-wider uppercase mt-1">{row.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* АТМОСФЕРА ПРИВАТНОЇ СТУДІЇ В ЖИТОМИРІ + ВІДГУКИ КЛІЄНТОК              */}
      {/* ===================================================================== */}
      <section id="studio" className="scroll-mt-24 py-24 px-6 md:px-12 bg-espresso text-alabaster">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center reveal-up">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] tracking-[0.3em] uppercase text-champagne">06. Приватний простір</p>
              <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-tight">
                Затишна студія в самому серці <span className="italic text-champagne">Житомира</span>
              </h2>
              <p className="text-sm text-taupe font-light leading-relaxed max-w-xl">
                Ніякого шуму великих салонів, черг і одночасного прийому трьох клієнтів. На час вашого запису студія
                належить лише вам: зручне ортопедичне крісло, правильне денне світло для точної оцінки відтінку, кава
                specialty або трав’яний чай.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-champagne mb-1.5">Адреса студії</p>
                  <p className="text-sm font-medium text-alabaster">м. Житомир, вул. Київська</p>
                  <p className="text-xs text-taupe mt-1">Район Соборної площі (зручна парковка поруч)</p>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-champagne mb-1.5">Графік прийому</p>
                  <p className="text-sm font-medium text-alabaster">Вт – Нд: 09:30 – 20:00</p>
                  <p className="text-xs text-taupe mt-1">За попереднім записом</p>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-champagne/30 bg-champagne/[0.05] mt-6">
                <div className="flex text-champagne text-xs mb-2">★★★★★</div>
                <p className="font-editorial text-xl italic text-alabaster/95 leading-relaxed">
                  «Вперше за 5 років у Житомирі мені зробили блонд, після якого волосся розчісується пальцями навіть без
                  кондиціонера! Пройшло вже 4 місяці, а відростання взагалі не видно.»
                </p>
                <p className="text-[11px] tracking-[0.2em] uppercase text-champagne mt-3">— Аліна К., клієнтка студії</p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="editorial-img-wrap rounded-[2rem] aspect-[4/3] border border-white/10 shadow-2xl">
                <img
                  src="https://lh3.googleusercontent.com/d/1JvArC_i87rbXnceB_W2rvP7nOzdr61VN"
                  alt="Інтер'єр приватної студії колористики Софії Захарчук у Житомирі"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-espresso/80 backdrop-blur-md text-[10px] tracking-widest uppercase text-alabaster border border-white/10">
                    Redken Shades EQ
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-espresso/80 backdrop-blur-md text-[10px] tracking-widest uppercase text-alabaster border border-white/10">
                    K18 Biomimetic
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-espresso/80 backdrop-blur-md text-[10px] tracking-widest uppercase text-alabaster border border-white/10">
                    Wella Illumina
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ФУТЕР ТА ФІНАЛЬНИЙ ЗАКЛИК ДО ДІЇ                                      */}
      {/* ===================================================================== */}
      <footer className="bg-obsidian text-alabaster pt-20 pb-10 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 pb-16 border-b border-white/10">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">
                Готові до бездоганного кольору?
              </p>
              <h2 className="font-editorial text-4xl sm:text-6xl font-light">
                Запишіться на безкоштовну <span className="italic text-champagne">діагностику</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openBookingModal()}
                data-cursor="ЗАПИСАТИСЬ"
                className="px-8 py-4 rounded-full bg-champagne text-espresso text-xs font-semibold tracking-[0.22em] uppercase hover:bg-champagneLight transition-all"
              >
                Онлайн-запис
              </button>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-full border border-white/20 text-alabaster text-xs tracking-[0.22em] uppercase hover:border-champagne hover:text-champagne transition-all"
              >
                Написати в Telegram
              </a>
            </div>
          </div>

          <div className="pt-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-taupe tracking-wider">
            <div className="flex items-center gap-4 font-editorial text-2xl text-alabaster tracking-wider">
              <img src={LOGO_URL} alt="ZAKHARCHUK.HAIR" referrerPolicy="no-referrer" className="brand-logo-dark" />
              <span>
                ZAKHARCHUK<span className="text-champagne">.</span>HAIR
              </span>
            </div>
            <div className="text-center">© 2026 Софія Захарчук. Експертна колористика у Житомирі. Усі права захищено.</div>
            <div className="flex space-x-6 uppercase text-[10px] tracking-[0.2em]">
              <a href="#top" className="hover:text-champagne transition-colors">
                Instagram
              </a>
              <a href="#top" className="hover:text-champagne transition-colors">
                Telegram
              </a>
              <a href="#top" className="hover:text-champagne transition-colors">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* МОДАЛЬНЕ ВІКНО ОНЛАЙН-ЗАПИСУ (Booking Modal)                          */}
      {/* ===================================================================== */}
      {bookingModalOpen && (
        <div
          id="booking-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBookingModal();
          }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-obsidian/80 backdrop-blur-md"
        >
          <div className="bg-alabaster text-espresso w-full max-w-lg rounded-[2rem] p-7 sm:p-10 relative shadow-2xl border border-espresso/10">
            <button
              type="button"
              onClick={closeBookingModal}
              aria-label="Закрити"
              className="absolute top-6 right-6 p-2.5 rounded-full border border-espresso/15 hover:border-espresso transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {!bookingSuccess ? (
              <div id="booking-form-container">
                <p className="text-[10px] tracking-[0.28em] uppercase text-champagne font-semibold mb-2">
                  Приватний запис • Житомир
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl font-light mb-2">Забронювати час</h3>
                <p className="text-xs text-taupe mb-6">
                  Залиште контакти — я зв’яжусь з вами у Telegram або Viber, щоб підібрати зручне віконце.
                </p>

                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-espresso/80 mb-1.5">
                      Ваше ім’я
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Наприклад, Олена"
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-espresso/15 text-sm focus:outline-none focus:border-champagne"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-espresso/80 mb-1.5">
                      Телефон / Telegram (@нік)
                    </label>
                    <input
                      type="text"
                      required
                      value={clientContact}
                      onChange={(e) => setClientContact(e.target.value)}
                      placeholder="+38 (0__) ___ __ __ або @username"
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-espresso/15 text-sm focus:outline-none focus:border-champagne"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-espresso/80 mb-1.5">
                      Бажана послуга або розрахунок
                    </label>
                    <textarea
                      rows={2}
                      value={clientService}
                      onChange={(e) => setClientService(e.target.value)}
                      placeholder="AirTouch, Тотал Блонд або консультація..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-espresso/15 text-xs leading-relaxed focus:outline-none focus:border-champagne"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-espresso text-alabaster text-xs font-medium tracking-[0.22em] uppercase hover:bg-champagne hover:text-espresso transition-all shadow-lg mt-2"
                  >
                    Надіслати заявку
                  </button>
                </form>
              </div>
            ) : (
              <div id="booking-success" className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-champagne/20 text-champagne flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="font-editorial text-3xl font-normal mb-2">Заявку прийнято!</h4>
                <p className="text-xs sm:text-sm text-taupe leading-relaxed mb-6">
                  Дякую за довіру! Софія зв’яжеться з вами найближчим часом для узгодження дати та часу візиту в
                  Житомирі.
                </p>
                <button
                  type="button"
                  onClick={closeBookingModal}
                  className="px-8 py-3.5 rounded-full bg-espresso text-alabaster text-xs tracking-[0.2em] uppercase"
                >
                  Повернутись на сайт
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* LIGHTBOX ДЛЯ ПЕРЕГЛЯДУ РОБІТ ПОРТФОЛІО                                */}
      {/* ===================================================================== */}
      {lightboxItem && (
        <div
          id="portfolio-lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8 bg-obsidian/92 backdrop-blur-lg"
        >
          <div className="max-w-4xl w-full bg-espresso text-alabaster rounded-[2rem] overflow-hidden border border-white/10 grid grid-cols-1 md:grid-cols-12 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Закрити"
              className="absolute top-4 right-4 z-20 p-3 rounded-full bg-espresso/80 border border-white/20 text-alabaster hover:border-champagne transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="md:col-span-6 aspect-[3/4] md:aspect-auto bg-obsidian">
              <img
                src={lightboxItem.img}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] tracking-[0.28em] uppercase text-champagne">{lightboxItem.badge}</span>
                <h3 className="font-editorial text-3xl sm:text-4xl font-light mt-2 mb-4">{lightboxItem.title}</h3>
                <p className="text-xs sm:text-sm text-taupe font-light leading-relaxed mb-6">{lightboxItem.desc}</p>

                <div className="space-y-3 text-xs border-y border-white/10 py-5 mb-6">
                  <div className="flex justify-between gap-4">
                    <span className="text-taupe">Формула / Догляд:</span>
                    <span className="text-alabaster font-medium text-right">{lightboxItem.formula}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-taupe">Тривалість:</span>
                    <span className="text-alabaster font-medium">{lightboxItem.time}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-taupe">Вартість роботи:</span>
                    <span className="text-champagne font-semibold tabular-nums">{lightboxItem.price}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const chosen = lightboxItem;
                  setLightboxItem(null);
                  openBookingModal(`Хочу фарбування як у портфоліо: "${chosen.title}" (${chosen.price})`);
                }}
                className="w-full py-4 rounded-full bg-champagne text-espresso text-xs font-semibold tracking-[0.2em] uppercase hover:bg-champagneLight transition-colors"
              >
                Записатись на таке фарбування
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
