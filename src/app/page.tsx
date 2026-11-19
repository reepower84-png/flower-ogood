"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/site.config";
import { CATEGORIES, REVIEWS, FEATURES, won, minPrice, type Item } from "@/data";

/* 오굿 꽃배달 — 블랙 & 골드 플라워 부티크.
   풀블리드 히어로 → 카테고리 셀렉터 → 가로 스냅 캐러셀.
   상품을 누르면 '금액 상이' 안내 팝업을 먼저 띄우고, 확인 시 전화로 연결합니다. */

const SECTIONS = [
  { id: "collection", label: "컬렉션", en: "Collection" },
  { id: "maison", label: "메종", en: "Maison" },
  { id: "voices", label: "고객의 말", en: "Voices" },
  { id: "concierge", label: "컨시어지", en: "Concierge" },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

const HERO = CATEGORIES.find((c) => c.key === "꽃다발")?.items[2] ?? CATEGORIES[0].items[0];
const img = (it: Item) => `/${it.folder}/${it.name}.jpg`;

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={className} aria-hidden="true">
      <path
        d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 4.9 4.9l1.3-2 4 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Arrow({ dir, className }: { dir: "l" | "r"; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true">
      {dir === "r" ? <path d="M4 12h15M14 6l6 6-6 6" /> : <path d="M20 12H5M10 6l-6 6 6 6" />}
    </svg>
  );
}

/** 원형 샴페인 메달 안의 로고 */
function Medal({ size }: { size: "sm" | "lg" }) {
  const box = size === "sm" ? "w-[54px] h-[54px] sm:w-[60px] sm:h-[60px]" : "w-36 h-36 sm:w-44 sm:h-44";
  return (
    <span className={`medal ${box} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}>
      {SITE.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={SITE.logo} alt={SITE.name} className="w-[84%] h-[84%] object-contain" />
      ) : (
        <span className="font-serif-ko text-[var(--gold-deep)] font-bold">{SITE.name}</span>
      )}
    </span>
  );
}

function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className={`font-eng flex items-center gap-3 text-[11px] sm:text-xs text-[var(--gold)] ${center ? "justify-center" : ""}`}>
      <span className="h-px w-6 bg-[var(--gold)]/70" />
      {children}
      {center && <span className="h-px w-6 bg-[var(--gold)]/70" />}
    </p>
  );
}

export default function Home() {
  const [active, setActive] = useState("collection");
  const [menuOpen, setMenuOpen] = useState(false);
  const [catIdx, setCatIdx] = useState(0);
  const [notice, setNotice] = useState<Item | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tel = `tel:${SITE.phoneHref}`;
  const cat = CATEGORIES[catIdx];

  useEffect(() => {
    const ob = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) ob.observe(el);
    });
    return () => ob.disconnect();
  }, []);

  // 팝업이 열려 있는 동안 배경 스크롤 잠금 + ESC 로 닫기
  useEffect(() => {
    if (!notice) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setNotice(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [notice]);

  const go = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pick = (i: number) => {
    setCatIdx(i);
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
    window.setTimeout(() => {
      document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 80);
  };

  const slide = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <>
      {/* ───────── Header ───────── */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[var(--background)]/92 backdrop-blur-md border-b border-[var(--line)]">
        <nav className="max-w-7xl mx-auto px-4 sm:px-8 h-[76px] flex items-center justify-between gap-3">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={`${SITE.name} 홈으로`}
            className="flex items-center gap-3 min-w-0"
          >
            <Medal size="sm" />
            <span className="hidden sm:flex flex-col items-start leading-none">
              <span className="font-serif-ko text-[17px] font-semibold text-[var(--champagne)]">{SITE.name}</span>
              <span className="font-eng mt-1.5 text-[10px] text-[var(--gold)]">Flower Boutique</span>
            </span>
          </button>

          <ul className="hidden lg:flex items-center gap-1">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => go(s.id)}
                  className={`group flex flex-col items-center px-4 py-2 transition ${
                    active === s.id ? "text-[var(--gold-light)]" : "text-[var(--muted)] hover:text-[var(--champagne)]"
                  }`}
                >
                  <span className="font-eng text-[10px] tracking-[0.3em] opacity-70">{s.en}</span>
                  <span className="font-serif-ko text-sm mt-0.5">{s.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-3">
            <a
              href={tel}
              className="flex items-center gap-2 h-11 px-4 sm:px-5 border border-[var(--gold)] text-[var(--gold-light)] hover:bg-[var(--gold)] hover:text-[var(--background)] transition"
            >
              <PhoneIcon className="w-4 h-4" />
              <span className="font-serif-ko text-sm tabular-nums tracking-wide">
                <span className="sm:hidden">전화 주문</span>
                <span className="hidden sm:inline">{SITE.phone}</span>
              </span>
            </a>
            <button
              className="lg:hidden w-11 h-11 flex flex-col items-center justify-center gap-[7px]"
              aria-label="메뉴 열기"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={`block w-6 h-px bg-[var(--gold-light)] transition ${menuOpen ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`block w-6 h-px bg-[var(--gold-light)] transition ${menuOpen ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
        {menuOpen && (
          <ul className="lg:hidden border-t border-[var(--line)] bg-[var(--background)] px-6 py-3 anim-fade">
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <button
                  onClick={() => go(s.id)}
                  className="w-full flex items-baseline gap-4 py-4 border-b border-[var(--line)] last:border-0 text-left"
                >
                  <span className="font-eng text-[11px] text-[var(--gold)] w-6">{ROMAN[i]}</span>
                  <span className={`font-serif-ko text-lg ${active === s.id ? "text-[var(--gold-light)]" : "text-[var(--champagne)]"}`}>
                    {s.label}
                  </span>
                  <span className="font-eng ml-auto text-[10px] text-[var(--muted)]">{s.en}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main className="flex-1 pt-[76px]">
        {/* ───────── Hero (풀블리드) ───────── */}
        <section className="relative overflow-hidden border-b border-[var(--line)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img(HERO)}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-[6px] brightness-[0.32] saturate-[0.8]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,#0c0a08_75%)]" />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-20 lg:py-24 grid grid-cols-[1fr_auto] lg:grid-cols-[1.1fr_0.9fr] items-center gap-4 sm:gap-10">
            <div className="min-w-0">
              <Eyebrow>Maison O-Good</Eyebrow>
              <h1 className="font-serif-ko mt-3 sm:mt-6 text-[26px] leading-[1.3] sm:text-5xl lg:text-6xl font-light text-[var(--champagne)] break-keep">
                한 송이에도
                <br />
                <span className="text-gold-grad font-semibold">격을 담습니다</span>
              </h1>
              <p className="mt-3 sm:mt-6 text-[13px] sm:text-base text-[var(--muted)] leading-relaxed break-keep max-w-md">
                축하와 위로, 감사의 순간을 위한 플라워 부티크. 전국 어디든 당일, 정성껏 전해드립니다.
              </p>
              <div className="mt-5 sm:mt-9 hidden sm:flex items-center gap-4">
                <button
                  onClick={() => go("collection")}
                  className="h-12 px-7 bg-[var(--gold)] text-[var(--background)] font-serif-ko font-semibold hover:bg-[var(--gold-light)] transition"
                >
                  컬렉션 보기
                </button>
                <a href={tel} className="h-12 px-6 flex items-center gap-2 text-[var(--gold-light)] border-b border-[var(--gold)]/50 hover:border-[var(--gold-light)] transition">
                  <PhoneIcon className="w-4 h-4" />
                  <span className="tabular-nums">{SITE.phone}</span>
                </a>
              </div>
            </div>
            {/* 아치 프레임 대표 상품 */}
            <div className="justify-self-end">
              <div className="relative w-[118px] sm:w-[260px] lg:w-[340px] aspect-[3/4] rounded-t-full p-[5px] sm:p-2 border border-[var(--gold)]/70">
                <div className="w-full h-full rounded-t-full overflow-hidden bg-[var(--champagne)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(HERO)} alt={HERO.name} className="w-full h-full object-cover" />
                </div>
                <span className="font-eng absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[var(--background)] px-2 sm:px-3 text-[9px] sm:text-[11px] text-[var(--gold)]">
                  Signature
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Collection ───────── */}
        <section id="collection" className="pt-6 sm:pt-16 pb-16 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex items-end justify-between gap-4 mb-4 sm:mb-8">
              <div>
                <Eyebrow>The Collection</Eyebrow>
                <h2 className="font-serif-ko mt-2 sm:mt-3 text-xl sm:text-3xl text-[var(--champagne)]">컬렉션을 선택하세요</h2>
              </div>
              <p className="hidden sm:block text-sm text-[var(--muted)]">6 Collections · 42 Pieces</p>
            </div>

            {/* 카테고리 셀렉터 */}
            <div role="tablist" aria-label="상품 카테고리" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-l border-[var(--line)]">
              {CATEGORIES.map((c, i) => {
                const on = i === catIdx;
                return (
                  <button
                    key={c.key}
                    role="tab"
                    aria-selected={on}
                    aria-controls="showcase"
                    onClick={() => pick(i)}
                    className={`relative text-left px-3.5 py-3 sm:px-5 sm:py-6 border-r border-b border-[var(--line)] transition min-h-[60px] ${
                      on ? "bg-[var(--surface-2)]" : "hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span className={`absolute top-0 left-0 right-0 h-[2px] transition ${on ? "bg-[var(--gold)]" : "bg-transparent"}`} />
                    <span className="flex items-baseline gap-2.5">
                      <span className={`font-eng text-[11px] sm:text-xs w-5 ${on ? "text-[var(--gold-light)]" : "text-[var(--gold)]/70"}`}>
                        {ROMAN[i]}
                      </span>
                      <span className={`font-serif-ko text-[15px] sm:text-lg break-keep ${on ? "text-[var(--gold-light)] font-semibold" : "text-[var(--champagne)]"}`}>
                        {c.name}
                      </span>
                    </span>
                    <span className="mt-1 sm:mt-2 pl-[30px] block text-[11px] sm:text-xs text-[var(--muted)] tabular-nums">
                      {won(minPrice(c))}~ · {c.items.length}종
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 가로 스냅 캐러셀 */}
          <div id="showcase" role="tabpanel" aria-label={cat.name} className="mt-8 sm:mt-12 scroll-mt-[90px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="font-eng text-[11px] text-[var(--gold)]">
                  Collection {ROMAN[catIdx]} / VI
                </p>
                <h3 className="font-serif-ko mt-1.5 text-2xl sm:text-4xl font-light text-[var(--champagne)]">{cat.name}</h3>
                <p className="mt-1 text-[13px] sm:text-sm text-[var(--muted)] break-keep">{cat.desc}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => slide(-1)}
                  aria-label="이전 상품"
                  className="w-11 h-11 rounded-full border border-[var(--line)] text-[var(--gold-light)] flex items-center justify-center hover:border-[var(--gold)] transition"
                >
                  <Arrow dir="l" className="w-5 h-5" />
                </button>
                <button
                  onClick={() => slide(1)}
                  aria-label="다음 상품"
                  className="w-11 h-11 rounded-full border border-[var(--line)] text-[var(--gold-light)] flex items-center justify-center hover:border-[var(--gold)] transition"
                >
                  <Arrow dir="r" className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              key={cat.key}
              ref={trackRef}
              className="no-scrollbar anim-fade mt-5 sm:mt-8 flex gap-3 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:scroll-px-8 px-4 sm:px-8 lg:px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] lg:scroll-px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] pb-2"
            >
              {cat.items.map((it, n) => (
                <button
                  key={`${it.folder}-${it.name}`}
                  onClick={() => setNotice(it)}
                  className="group snap-start shrink-0 w-[62%] sm:w-[260px] lg:w-[280px] text-left"
                >
                  <div className="relative aspect-[3/4] p-2 border border-[var(--line)] group-hover:border-[var(--gold)] transition">
                    <div className="w-full h-full overflow-hidden bg-[var(--champagne)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img(it)}
                        alt={it.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <span className="font-eng absolute top-4 left-4 bg-[var(--background)]/85 px-2 py-1 text-[10px] text-[var(--gold-light)] tabular-nums">
                      No.{String(n + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="pt-4 px-1">
                    <p className="font-serif-ko text-[15px] sm:text-base text-[var(--champagne)] break-keep leading-snug min-h-[2.6em]">
                      {it.name}
                    </p>
                    <div className="mt-2 pt-2 border-t border-[var(--line)] flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-[15px] text-[var(--gold-light)] tabular-nums">{won(it.price)}~</span>
                      <span className="font-eng text-[10px] text-[var(--muted)] group-hover:text-[var(--gold)] transition">
                        Inquire
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <p className="max-w-7xl mx-auto px-4 sm:px-8 mt-6 text-[11px] sm:text-xs text-[var(--muted)] break-keep">
              * 옆으로 넘겨 더 보실 수 있습니다. 제품별 금액은 상이할 수 있으며, 정확한 금액은 상담 시 안내해 드립니다.
            </p>
          </div>
        </section>

        {/* ───────── Maison (서비스) ───────── */}
        <section id="maison" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[var(--surface)] border-y border-[var(--line)]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
            <div>
              <Eyebrow>The Maison</Eyebrow>
              <h2 className="font-serif-ko mt-4 text-3xl sm:text-5xl font-light leading-tight text-[var(--champagne)] break-keep">
                가장 귀한 순간을
                <br />
                <span className="text-gold-grad font-semibold">늦지 않게</span>
              </h2>
              <p className="mt-6 text-sm sm:text-base text-[var(--muted)] leading-relaxed break-keep max-w-sm">
                {SITE.name}은 365일, 전국 어디든 당일 배송으로 마음을 전합니다.
              </p>
            </div>
            <ol>
              {FEATURES.map((f, i) => (
                <li key={f.t} className="grid grid-cols-[56px_1fr] sm:grid-cols-[96px_1fr] gap-4 py-7 sm:py-9 border-t border-[var(--line)] last:border-b">
                  <span className="font-eng text-3xl sm:text-5xl tracking-normal text-gold-grad leading-none">{ROMAN[i]}</span>
                  <div>
                    <h3 className="font-serif-ko text-lg sm:text-2xl text-[var(--champagne)]">{f.t}</h3>
                    <p className="mt-2 text-sm sm:text-base text-[var(--muted)] break-keep">{f.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── Voices (후기) ───────── */}
        <section id="voices" className="py-20 sm:py-28 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <Eyebrow center>Voices</Eyebrow>
              <h2 className="font-serif-ko mt-4 text-2xl sm:text-4xl font-light text-[var(--champagne)]">고객님이 남겨주신 말</h2>
            </div>

            {/* 대표 후기 */}
            <figure className="mt-12 sm:mt-16 max-w-3xl mx-auto text-center">
              <span className="font-eng block text-6xl sm:text-8xl leading-none tracking-normal text-[var(--gold)]/50">&ldquo;</span>
              <blockquote className="font-serif-ko -mt-4 sm:-mt-6 text-lg sm:text-2xl font-light leading-relaxed text-[var(--champagne)] break-keep">
                {REVIEWS[0].body}
              </blockquote>
              <figcaption className="mt-6 text-sm text-[var(--gold)]">
                — {REVIEWS[0].name} 고객님 · {REVIEWS[0].title}
              </figcaption>
            </figure>

            <div className="hair h-px w-full mt-14 sm:mt-20" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
              {REVIEWS.slice(1).map((r) => (
                <figure key={r.name} className="py-8 border-b border-[var(--line)]">
                  <div className="text-[var(--gold)] text-xs tracking-[0.35em]" aria-label="별점 5점">★★★★★</div>
                  <h3 className="font-serif-ko mt-3 text-base text-[var(--champagne)] break-keep">{r.title}</h3>
                  <blockquote className="mt-2 text-sm text-[var(--muted)] leading-relaxed break-keep">{r.body}</blockquote>
                  <figcaption className="font-eng mt-4 text-[10px] text-[var(--gold)]/80 normal-case tracking-[0.2em]">
                    {r.name} 고객님
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Concierge (전화 상담) ───────── */}
        <section id="concierge" className="px-4 sm:px-8 pb-20 sm:pb-28">
          <div className="max-w-5xl mx-auto relative border border-[var(--gold)]/60 p-1.5 sm:p-2">
            <div className="border border-[var(--line)] bg-[radial-gradient(ellipse_at_top,#2a2218_0%,#0c0a08_70%)] px-5 py-14 sm:px-14 sm:py-20 text-center">
              <Eyebrow center>Concierge</Eyebrow>
              <h2 className="font-serif-ko mt-5 text-2xl sm:text-4xl font-light text-[var(--champagne)] leading-snug break-keep">
                전화 한 통이면
                <br />
                나머지는 저희가 준비합니다
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[var(--muted)] break-keep">
                상품 선택부터 리본 문구, 배송까지 상담사가 함께합니다.
              </p>
              <a href={tel} className="group mt-10 inline-flex flex-col items-center">
                <span className="font-eng text-[11px] text-[var(--gold)]">Call the Boutique</span>
                <span className="font-serif-ko mt-3 text-[40px] sm:text-7xl font-light tabular-nums text-gold-grad leading-none">
                  {SITE.phone}
                </span>
                <span className="mt-8 inline-flex items-center gap-2 h-12 px-8 bg-[var(--gold)] text-[var(--background)] font-serif-ko font-semibold group-hover:bg-[var(--gold-light)] transition">
                  <PhoneIcon className="w-5 h-5" />
                  지금 전화 연결
                </span>
              </a>
              <div className="mt-12 grid grid-cols-3 max-w-xl mx-auto border-t border-[var(--line)] pt-6 text-[var(--muted)]">
                {[
                  { e: "365 Days", k: "연중무휴 상담" },
                  { e: "Same Day", k: "당일 배송 접수" },
                  { e: "Nationwide", k: "전국 배송*" },
                ].map((v) => (
                  <div key={v.e} className="px-1">
                    <p className="font-eng text-[9px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.3em] text-[var(--gold)]">{v.e}</p>
                    <p className="font-serif-ko mt-1.5 text-[13px] sm:text-sm text-[var(--champagne)] break-keep">{v.k}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] text-[var(--muted)]">* 도서·산간 일부 지역 제외</p>
            </div>
          </div>
        </section>
      </main>

      {/* 플로팅 전화 */}
      <a
        href={tel}
        aria-label={`${SITE.phone} 전화 상담`}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-14 h-14 sm:w-auto sm:h-14 sm:px-6 rounded-full flex items-center justify-center gap-2 bg-[var(--gold)] text-[var(--background)] shadow-[0_10px_30px_rgba(0,0,0,0.55)] ring-1 ring-[var(--gold-light)] ring-offset-2 ring-offset-[var(--background)] hover:bg-[var(--gold-light)] transition"
      >
        <PhoneIcon className="w-6 h-6" />
        <span className="hidden sm:inline font-serif-ko font-semibold tabular-nums">{SITE.phone}</span>
      </a>

      {/* ───────── Footer ───────── */}
      <footer className="border-t border-[var(--line)] bg-[#080706] pt-16 pb-28 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <Medal size="lg" />
          <p className="font-eng mt-8 text-[11px] text-[var(--gold)]">O-Good Flower Boutique</p>
          <div className="hair h-px w-32 mt-5" />
          <p className="mt-5 text-sm text-[var(--muted)] break-keep">
            축하화환 · 근조화환 · 꽃다발 · 꽃바구니 · 관엽화분 · 동서양란 · 전국 당일배송
          </p>
          <a
            href={tel}
            className="font-serif-ko mt-4 inline-flex items-center gap-2 min-h-11 px-3 text-2xl text-[var(--gold-light)] hover:text-[var(--champagne)] transition tabular-nums"
          >
            <PhoneIcon className="w-5 h-5" />
            {SITE.phone}
          </a>
          <p className="mt-8 text-xs text-[var(--muted)]/70">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ───────── 상품 클릭 → 금액 안내 팝업 → 전화 연결 ───────── */}
      {notice && (
        <div
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm anim-fade"
          onClick={() => setNotice(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-title"
            className="anim-modal w-full max-w-md bg-[var(--surface)] border border-[var(--gold)]/70 p-1.5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border border-[var(--line)] px-6 pt-8 pb-6 text-center">
              <div className="mx-auto w-20 h-20 rounded-full overflow-hidden border border-[var(--gold)]/60 bg-[var(--champagne)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(notice)} alt="" className="w-full h-full object-cover" />
              </div>
              <p className="font-eng mt-5 text-[10px] text-[var(--gold)]">Concierge Notice</p>
              <h3 id="notice-title" className="font-serif-ko mt-2 text-xl sm:text-2xl text-[var(--champagne)] break-keep">
                {notice.name}
              </h3>
              <div className="hair h-px w-16 mx-auto mt-4" />
              <p className="mt-5 text-[15px] leading-relaxed text-[var(--foreground)]/90 break-keep">{SITE.priceNotice}</p>
              <p className="mt-4 text-sm text-[var(--muted)]">
                대표번호 <span className="text-[var(--gold-light)] tabular-nums">{SITE.phone}</span>
              </p>
              <div className="mt-7 grid grid-cols-2 gap-2">
                <button
                  onClick={() => setNotice(null)}
                  className="h-12 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--champagne)] hover:border-[var(--gold)]/60 transition"
                >
                  취소
                </button>
                <a
                  href={tel}
                  onClick={() => setNotice(null)}
                  autoFocus
                  className="h-12 flex items-center justify-center gap-1.5 bg-[var(--gold)] text-[var(--background)] font-semibold hover:bg-[var(--gold-light)] transition"
                >
                  <PhoneIcon className="w-4 h-4" />
                  전화 연결
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
