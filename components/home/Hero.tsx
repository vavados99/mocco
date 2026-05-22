'use client';
// Hero V2 — contained cinematic catalogue frame.
// Slider mechanics preserved; copy and trust rail live inside the 16:9 frame.

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper/types';
import { Autoplay, EffectFade, Keyboard, Navigation } from 'swiper/modules';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/effect-fade';

const SLIDE_DURATION = 8000;

type Slide = {
  id: number;
  counter: string;
  name: string;
  eyebrow: string;
  title: string;
  titleItalic: string;
  desc: string;
  image: string;
  imageFallback: string;
  imageAlt: string;
  imagePosition?: string;
};

const SLIDES: Slide[] = [
  {
    id: 1,
    counter: '01',
    name: 'СМАК',
    eyebrow: '✦ СМАК',
    title: 'Смак залишається після останньої ложки.',
    titleItalic: 'І повертає гостя до вашої вітрини.',
    desc:
      "Карамель тягнеться, тісто пахне маслом, крем тане повільно. Ми робимо десерти для тієї паузи, коли в кав'ярні стає тихо, а гість уже знає: він зайде ще.",
    image: '/images/hero/slide-1-ritual.png',
    imageFallback: '/images/hero/slide-1-ritual.png',
    imageAlt: 'Карамельний чизкейк Mocco на сланцевій дошці поряд із брендовою карткою кафе',
    imagePosition: 'center 55%',
  },
  {
    id: 2,
    counter: '02',
    name: 'ДОВІРА',
    eyebrow: '✦ ДОВІРА',
    title: 'Довіра починається з першого шматочка.',
    titleItalic: 'А тримається на повній полиці.',
    desc:
      "Так нас обрали 137 кав'ярень Харкова: не за гучні обіцянки, а за повну вітрину зранку. Коли черга росте, десерти вже на місці, а полиця лишається щедрою і спокійною.",
    image: '/images/hero/slide-2-partner.png',
    imageFallback: '/images/hero/slide-2-partner.png',
    imageAlt: 'Вітрина партнерської кав\'ярні з трайфлами Mocco та баристою за стійкою',
    imagePosition: 'center 58%',
  },
  {
    id: 3,
    counter: '03',
    name: 'РЕМЕСЛО',
    eyebrow: '✦ РЕМЕСЛО',
    title: 'Смак прокидається раніше за місто.',
    titleItalic: 'Ми бережемо його холодом і руками.',
    desc:
      'О четвертій ранку в цеху ще тихо. Сирна маса лягає рівно, ягода блищить, крем слухається лопатки. Потім шок-заморозка зупиняє мить, щоб у вас десерт розтанув так само ніжно.',
    image: '/images/hero/slide-3-fresh.png',
    imageFallback: '/images/hero/slide-3-fresh.png',
    imageAlt: 'Кондитер Mocco декорує чизкейк на нічній зміні цеху о 04:00',
    imagePosition: 'center 50%',
  },
  {
    id: 4,
    counter: '04',
    name: 'ВІТРИНА',
    eyebrow: '✦ ВІТРИНА',
    title: 'Вітрина говорить без слів.',
    titleItalic: 'Вона говорить карамеллю, кремом і хрустом.',
    desc:
      'У каталозі 25 позицій: чизкейки, трайфли, шу й мілфей для повної полиці без зайвого шуму. Партнер бачить готовий ритм, а гість — шматочок, до якого сама тягнеться рука.',
    image: '/images/hero/slide-4-vitrina.png',
    imageFallback: '/images/hero/slide-4-vitrina.png',
    imageAlt: 'Повна вітрина Mocco — мілфей, трайфли, чизкейки, шу на дерев\'яній стійці',
    imagePosition: 'center 60%',
  },
];

const HERO_METRICS = [
  {
    value: '137+',
    label: "партнерських кав'ярень",
    note: '+5 за останній квартал',
    featured: true,
  },
  {
    value: '25+',
    label: 'позицій у каталозі',
    note: 'трайфли, шу, чізкейки',
  },
  {
    value: '7',
    label: 'років на ринку',
    note: 'стабільний графік',
  },
  {
    value: '04:00',
    label: 'початок зміни',
    note: 'щоденний ритуал цеху',
    mono: true,
  },
];

const copyEnter: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25 } },
};

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const swiperRef = useRef<SwiperType | null>(null);

  const current = SLIDES[activeIndex];

  return (
    <section className="hero-v2" aria-label="Mocco hero">
      <div
        className="hero-v2__cinema"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <Swiper
          modules={[Autoplay, EffectFade, Keyboard, Navigation]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={
            isPaused ? false : { delay: SLIDE_DURATION, disableOnInteraction: false }
          }
          speed={1500}
          loop
          keyboard={{ enabled: true }}
          a11y={{ enabled: true }}
          onSwiper={(s) => {
            swiperRef.current = s;
          }}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          className="hero-v2__swiper"
        >
          {SLIDES.map((slide) => (
            <SwiperSlide key={slide.id}>
              <SlidePhoto slide={slide} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="hero-v2__photo-overlay" aria-hidden />
        <span className="hero-v2__corner hero-v2__corner--tl" aria-hidden />
        <span className="hero-v2__corner hero-v2__corner--tr" aria-hidden />
        <span className="hero-v2__corner hero-v2__corner--bl" aria-hidden />
        <span className="hero-v2__corner hero-v2__corner--br" aria-hidden />

        <div className="hero-v2__indicator">
          <span className="indicator-v2__num">{current.counter}</span>
          <span className="indicator-v2__divider" aria-hidden>
            /
          </span>
          <span className="indicator-v2__total">04</span>
          <span className="indicator-v2__tag">{current.name}</span>
        </div>

        <span className="hero-v2__brand-mark" aria-hidden>
          ✦ MOCCO · EST. 2019
        </span>

        <button
          type="button"
          className="hero-v2__arrow hero-v2__arrow--prev"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Попередній слайд"
        >
          <ArrowLeft aria-hidden size={19} strokeWidth={1.5} />
        </button>
        <button
          type="button"
          className="hero-v2__arrow hero-v2__arrow--next"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Наступний слайд"
        >
          <ArrowRight aria-hidden size={19} strokeWidth={1.5} />
        </button>

        <div className="hero-v2__pagination" role="tablist" aria-label="Слайди hero">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => swiperRef.current?.slideToLoop(i)}
              aria-label={`Слайд ${i + 1}: ${s.name}`}
              aria-selected={i === activeIndex}
              role="tab"
              className={`pag-tick-v2 ${i === activeIndex ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>

      {/* COPY BLOCK — sibling of cinema, sits below photo */}
      <div className="hero-v2__lower-stage">
        <div className="hero-v2__overlay">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={copyEnter}
              className="hero-v2__copy-card"
            >
              <span className="hero-v2__eyebrow">
                {current.eyebrow} · MOCCO EST. 2019
              </span>
              <h1 className="hero-v2__title">
                <span>{current.title}</span>
                <em>{current.titleItalic}</em>
              </h1>
              <p className="hero-v2__desc">{current.desc}</p>

              <div className="hero-v2__actions">
                <Link href="/catalog" className="hero-v2__cta-primary">
                  дивитись каталог <span aria-hidden>→</span>
                </Link>
                <Link href="#manager" className="hero-v2__cta-ghost">
                  або написати Олені
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hero-v2__gold-thread" aria-hidden>
          <span>ритуал, що повертає гостей</span>
        </div>

        <div className="hero-v2__metrics-rail" aria-label="Показники Mocco">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className={`hero-v2__metric ${
                metric.featured ? 'hero-v2__metric--featured' : ''
              } ${metric.mono ? 'hero-v2__metric--mono' : ''}`}
            >
              <span className="hero-v2__metric-value">{metric.value}</span>
              <span className="hero-v2__metric-label">{metric.label}</span>
              <span className="hero-v2__metric-note">{metric.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SlidePhoto({ slide }: { slide: Slide }) {
  const [src, setSrc] = useState(slide.image);

  return (
    <div className="hero-v2__photo">
      <Image
        src={src}
        alt={slide.imageAlt}
        fill
        priority={slide.id === 1}
        quality={88}
        sizes="(min-width: 1660px) 1560px, calc(100vw - 32px)"
        className="hero-v2__photo-img"
        style={{ objectPosition: slide.imagePosition ?? 'center' }}
        onError={() => {
          if (src !== slide.imageFallback) setSrc(slide.imageFallback);
        }}
      />
    </div>
  );
}
