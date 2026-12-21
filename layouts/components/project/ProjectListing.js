"use client";

import LinkArrow from '@components/LinkArrow';
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const PAGE_SIZE = 9;

function thumbnailStyle(card) {
  return card.id === 20
    ? "bg-[#080d11] object-contain p-2"
    : "object-cover transition-transform duration-700 group-hover:scale-105";
}

function FilterPicker({ label, options, value, onSelect }) {
  const [open, setOpen] = useState(false);
  const picker = useRef(null);
  const trigger = useRef(null);
  const panelId = `filter-${label}`;

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event) => {
      if (!picker.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function dismiss() {
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  }

  return (
    <div ref={picker} className="relative min-w-0"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") dismiss();
      }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={open ? panelId : undefined}
        aria-label={`Filter by ${label}: ${value}`}
        className="flex min-h-12 w-full items-center justify-between gap-2 rounded-xl border border-line/30 px-4 text-left hover:border-accent focus-visible:outline-accent aria-expanded:border-accent"
        onClick={() => setOpen(!open)}>
        <span className="truncate">{value}</span>
        <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"
          className={`shrink-0 text-accent transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M1 1L8 8L15 1" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      {open && (
        <div id={panelId} role="group" aria-label={`Filter by ${label}`} data-lenis-prevent=""
          className="absolute right-0 top-full z-30 mt-2 max-h-[min(45dvh,22rem)] w-full overflow-y-auto overscroll-contain rounded-2xl border border-line/20 bg-[var(--panel)] p-2 text-ink shadow-2xl md:min-w-[17rem]">
          {options.map(option => (
            <button key={option} type="button" aria-pressed={option === value}
              className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left hover:bg-line/10 focus-visible:outline-accent aria-pressed:bg-primary aria-pressed:font-semibold aria-pressed:text-black"
              onClick={() => { onSelect(option); dismiss(); }}>
              {option}{option === value && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectListing({ cards = [], capabilityOptions = [], industryOptions = [] }) {
  const [query, setQuery] = useState("");
  const [capability, setCapability] = useState("All capabilities");
  const [industry, setIndustry] = useState("All industries");
  const [page, setPage] = useState(1);

  const featured = cards.find((card) => card.featured) || cards[0];
  const filtered = useMemo(() => cards.filter((card) => {
    const text = `${card.title} ${card.fullTitle} ${card.summary} ${card.industry} ${card.capabilities.join(" ")}`.toLowerCase();
    return text.includes(query.trim().toLowerCase()) &&
      (capability === "All capabilities" || card.capabilities.includes(capability)) &&
      (industry === "All industries" || card.industry === industry);
  }), [cards, query, capability, industry]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const updateQuery = (value) => { setQuery(value); setPage(1); };
  const updateCapability = (value) => { setCapability(value); setPage(1); };
  const updateIndustry = (value) => { setIndustry(value); setPage(1); };
  const reset = () => { setQuery(""); setCapability("All capabilities"); setIndustry("All industries"); setPage(1); };

  return <main className="studio-work min-h-screen overflow-x-clip">
    <section className="mx-auto max-w-[1480px] px-5 pb-16 pt-36 md:px-10 lg:px-16 lg:pb-24 lg:pt-44"><p className="text-xs font-bold uppercase tracking-[.22em] text-accent">Projects / The archive</p><div className="mt-7 grid gap-7 lg:grid-cols-[1fr_.45fr] lg:items-end"><h1 className="text-[clamp(4.5rem,11vw,10rem)] font-semibold leading-[.85] tracking-[-.07em]">Work in<br /><span className="text-accent">practice.</span></h1><p className="max-w-md text-lg leading-relaxed text-muted">Browse the products we&apos;ve built, the problems behind them, and the teams involved.</p></div></section>

    {featured && <section className="mx-auto max-w-[1480px] px-5 md:px-10 lg:px-16"><Link href={`/project/${featured.id}`} className="group grid overflow-hidden rounded-2xl border border-line/15 bg-[var(--feature)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:grid-cols-[1.15fr_.85fr]"><div className="relative aspect-[1.45] overflow-hidden lg:aspect-auto"><Image src={featured.imageUrl} alt={`${featured.title} project interface`} fill priority sizes="(min-width: 1024px) 55vw, 90vw" className={thumbnailStyle(featured)} /></div><div className="flex flex-col justify-between gap-10 p-7 md:p-10 lg:p-14"><p className="text-xs font-bold uppercase tracking-[.2em] text-accent">Featured case study / {featured.industry}</p><div><h2 className="text-4xl font-semibold tracking-tight md:text-6xl">{featured.title}</h2><p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{featured.summary}</p></div><div className="flex items-end justify-between border-t border-line/20 pt-6"><span className="text-sm text-muted">{featured.capabilities.join(" · ")}</span><span className="text-3xl text-accent" aria-hidden="true"><LinkArrow /></span></div></div></Link></section>}

    <section className="mx-auto max-w-[1480px] px-5 py-24 md:px-10 lg:px-16 lg:py-32" id="all-work"><div className="flex flex-col justify-between gap-5 border-b border-line/20 pb-8 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[.22em] text-accent">Explore by interest</p><h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">All projects<span className="ml-3 align-top text-base text-accent">{String(filtered.length).padStart(2, "0")}</span></h2></div><p className="max-w-sm text-sm text-muted">Find a project by capability, field, or name.</p></div>
      <div className="grid gap-3 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,230px)_minmax(0,230px)]">
        <label className="flex min-w-0 cursor-text items-center gap-3 rounded-xl border border-line/30 px-4 focus-within:border-accent"><span aria-hidden="true" className="text-accent">⌕</span><span className="sr-only">Search projects</span><input type="search" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search projects" className="min-h-12 w-full min-w-0 bg-transparent outline-none placeholder:text-muted" /></label>
        <FilterPicker label="capability" options={["All capabilities", ...capabilityOptions]} value={capability} onSelect={updateCapability} />
        <FilterPicker label="industry" options={["All industries", ...industryOptions]} value={industry} onSelect={updateIndustry} />
      </div>
      {visible.length ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{visible.map((card) => <Link key={card.id} href={`/project/${card.id}`} className="group overflow-hidden rounded-xl border border-line/15 bg-[var(--panel)] transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"><div className="relative aspect-[1.45] overflow-hidden bg-[var(--preview)]">{card.imageUrl ? <Image src={card.imageUrl} alt={`${card.title} project interface`} fill sizes="(min-width: 1280px) 29vw, (min-width: 768px) 46vw, 90vw" className={thumbnailStyle(card)} /> : <div className="flex h-full items-end bg-[radial-gradient(circle_at_70%_25%,var(--glow),transparent_45%)] p-8"><span className="text-4xl font-semibold tracking-tight text-accent">{card.title}</span></div>}</div><div className="flex min-h-52 flex-col p-5 md:p-6"><p className="text-xs font-semibold uppercase tracking-widest text-accent">{card.industry}{card.year ? ` / ${card.year}` : ""}</p><h3 className="mt-4 text-2xl font-semibold leading-tight">{card.title}</h3><p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{card.summary}</p><div className="mt-auto flex items-end justify-between gap-3 pt-5 text-xs text-muted"><span>{card.capabilities.slice(0, 2).join(" · ")}</span><span className="text-xl text-accent" aria-hidden="true"><LinkArrow /></span></div></div></Link>)}</div> : <div className="rounded-xl border border-line/15 px-6 py-16 text-center"><h3 className="text-2xl font-semibold">No projects match yet.</h3><p className="mt-2 text-muted">Try a different search or clear the filters.</p><button type="button" onClick={reset} className="mt-6 rounded-full bg-primary px-6 py-3 font-semibold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Clear filters</button></div>}
      {totalPages > 1 && <div className="mt-10 flex items-center justify-between border-t border-line/20 pt-6"><button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page === 1} className="disabled:opacity-35 hover:text-accent focus-visible:outline focus-visible:outline-accent">← Previous</button><span className="text-sm text-muted">{page} / {totalPages}</span><button type="button" onClick={() => setPage((value) => Math.min(totalPages, value + 1))} disabled={page === totalPages} className="disabled:opacity-35 hover:text-accent focus-visible:outline focus-visible:outline-accent">Next →</button></div>}
    </section>
  </main>;
}
