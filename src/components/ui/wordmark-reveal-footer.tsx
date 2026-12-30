import * as React from 'react';
import { ArrowUp, Check, LoaderCircle, Mail, Phone } from 'lucide-react';

type FooterProps = React.ComponentProps<'footer'>;

export type FooterLink = {
  label: string;
  href?: string;
  onClick?: () => void;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
  twoColumns?: boolean;
};

export type FooterOffice = { city: string; timeZone: string };

export type FooterSocial = { label: string; href: string; icon: React.ReactNode };

export type FooterStatus = { label: string; tone?: 'ok' | 'warn' | 'down' };

export type FooterNewsletter = {
  placeholder?: string;
  label?: string;
  buttonLabel?: string;
  doneLabel?: string;
  onSubscribe: (email: string) => unknown;
};

export type FooterContact = {
  title: string;
  companyName: string;
  addressLines: string[];
  email: string;
  phone: string;
};

export type WordmarkRevealFooterProps = FooterProps & {
  wordmark: string;
  brand?: {
    name: string;
    logoSrc?: string;
    mark?: React.ReactNode;
    blurb: string;
    ctaLabel?: string;
    onCtaClick?: () => void;
  };
  columns: FooterColumn[];
  contact?: FooterContact;
  status?: FooterStatus;
  offices?: FooterOffice[];
  newsletter?: FooterNewsletter;
  socials?: FooterSocial[];
  legal?: FooterLink[];
  copyrightText?: string;
  showLegal?: boolean;
  seamlessTop?: boolean;
  reflection?: boolean;
  reveal?: 'mount' | 'inView' | 'manual';
  revealed?: boolean;
  defaultRevealed?: boolean;
  onRevealEnd?: () => void;
  ref?: FooterProps['ref'];
};

const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.55, 0, 0.8, 0.4)';

export const WORDMARK_TIMING = {
  lead: 260,
  stagger: 55,
  letter: 620,
  reflection: 420,
  drop: 380,
  statusAfter: 420,
  clocksAfter: 260,
} as const;

const BASE_FONT = 'clamp(44px, 10vw, 180px)';
const TONE = {
  ok: 'bg-[#C9A85C]',
  warn: 'bg-[#E7D095]',
  down: 'bg-destructive',
} as const;

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(true);
  React.useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduced;
}

export function formatOfficeTime(date: Date, timeZone: string) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
      timeZone,
    }).format(date);
  } catch {
    return '--:--';
  }
}

function canAnimate(node: Element | null): node is HTMLElement {
  return !!node && typeof (node as HTMLElement).animate === 'function';
}

export function WordmarkRevealFooter({
  wordmark,
  brand,
  columns,
  contact,
  status,
  offices,
  newsletter,
  socials,
  legal,
  copyrightText,
  showLegal = true,
  seamlessTop = false,
  reflection = true,
  reveal = 'inView',
  revealed,
  defaultRevealed = false,
  onRevealEnd,
  className = '',
  ref,
  ...rest
}: WordmarkRevealFooterProps) {
  const reduced = useReducedMotion();
  const baseId = React.useId();
  const [localRevealed, setLocalRevealed] = React.useState(defaultRevealed);
  const isRevealed = revealed ?? localRevealed;
  const controlled = revealed !== undefined;
  const [lit, setLit] = React.useState(false);
  const [hover, setHover] = React.useState(-1);
  const [metrics, setMetrics] = React.useState({ descent: 0, fit: 0 });
  const [now, setNow] = React.useState(0);
  const [mailStatus, setMailStatus] = React.useState<'idle' | 'invalid' | 'sending' | 'done'>(
    'idle'
  );

  const rootRef = React.useRef<HTMLElement | null>(null);
  const wordmarkRef = React.useRef<HTMLDivElement | null>(null);
  const rowRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLSpanElement | null>(null);
  const probeRef = React.useRef<HTMLSpanElement | null>(null);
  const reflectionRef = React.useRef<HTMLDivElement | null>(null);
  const letterRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const dotRef = React.useRef<HTMLSpanElement | null>(null);
  const haloRef = React.useRef<HTMLSpanElement | null>(null);
  const labelRef = React.useRef<HTMLSpanElement | null>(null);
  const officeRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const emailRef = React.useRef<HTMLInputElement | null>(null);
  const animations = React.useRef<Animation[]>([]);
  const timers = React.useRef<number[]>([]);
  const wasRevealed = React.useRef<boolean | null>(null);
  const onRevealEndRef = React.useRef(onRevealEnd);
  onRevealEndRef.current = onRevealEnd;

  const letters = React.useMemo(() => [...wordmark], [wordmark]);
  const lettersEnd =
    WORDMARK_TIMING.lead +
    Math.max(0, letters.length - 1) * WORDMARK_TIMING.stagger +
    WORDMARK_TIMING.letter;

  React.useEffect(() => {
    if (controlled || reveal === 'manual') return;
    if (reveal === 'mount') {
      setLocalRevealed(true);
      return;
    }
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') {
      setLocalRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const viewport = entry.rootBounds?.height ?? window.innerHeight;
          if (
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.3 || entry.intersectionRect.height >= viewport * 0.3)
          ) {
            setLocalRevealed(true);
            observer.disconnect();
          }
        }
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.75] }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [controlled, reveal]);

  React.useLayoutEffect(() => {
    const wrapper = wordmarkRef.current;
    const row = rowRef.current;
    const content = contentRef.current;
    const probe = probeRef.current;
    if (!wrapper || !row || !content || !probe) return;
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      wrapper.style.fontSize = BASE_FONT;
      const available = wrapper.clientWidth;
      const needed = Math.max(content.getBoundingClientRect().width, content.scrollWidth);
      const basePx = Number.parseFloat(getComputedStyle(wrapper).fontSize) || 72;
      const safeAvailable = available * 0.96;
      const fit =
        safeAvailable > 0 && needed > 0
          ? Math.max(
              18,
              Math.min(basePx, Math.floor(basePx * (safeAvailable / needed) * 10) / 10)
            )
          : 0;
      if (fit) wrapper.style.fontSize = `${fit}px`;
      const rowBox = row.getBoundingClientRect();
      const probeBox = probe.getBoundingClientRect();
      const descent = Math.max(0, Math.round((rowBox.bottom - probeBox.top) * 10) / 10);
      setMetrics((prev) =>
        prev.descent === descent && prev.fit === fit ? prev : { descent, fit }
      );
    };

    measure();
    const rafId = window.requestAnimationFrame(measure);

    // Re-measure as soon as web fonts (Cinzel) finish loading so width is always exact
    const fonts = document.fonts;
    if (fonts) {
      fonts.ready.then(measure).catch(() => undefined);
      fonts.addEventListener?.('loadingdone', measure);
    }

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measure()) : null;
    observer?.observe(wrapper, { box: 'border-box' });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      fonts?.removeEventListener?.('loadingdone', measure);
      observer?.disconnect();
    };
  }, [wordmark]);

  React.useLayoutEffect(() => {
    const previous = wasRevealed.current;
    wasRevealed.current = isRevealed;
    if (previous === isRevealed) return;
    for (const anim of animations.current) anim.cancel();
    animations.current = [];
    for (const timer of timers.current) window.clearTimeout(timer);
    timers.current = [];
    const nodes = letterRefs.current.slice(0, letters.length);
    const mirror = reflectionRef.current;
    const motionOk = !reduced && nodes.every((node) => canAnimate(node));

    if (isRevealed) {
      if (!motionOk) {
        setLit(true);
        timers.current.push(window.setTimeout(() => onRevealEndRef.current?.(), 0));
        return;
      }
      const risers = nodes.map((node, i) =>
        (node as HTMLElement).animate(
          [{ transform: 'translateY(115%)' }, { transform: 'translateY(0%)' }],
          {
            duration: WORDMARK_TIMING.letter,
            delay: WORDMARK_TIMING.lead + i * WORDMARK_TIMING.stagger,
            easing: EASE,
            fill: 'backwards',
          }
        )
      );
      animations.current.push(...risers);
      if (canAnimate(mirror)) {
        const target = getComputedStyle(mirror).opacity || '0.14';
        animations.current.push(
          mirror.animate([{ opacity: 0 }, { opacity: target }], {
            duration: WORDMARK_TIMING.reflection,
            delay: lettersEnd + 100,
            easing: 'ease-out',
            fill: 'backwards',
          })
        );
      }
      Promise.all(risers.map((a) => a.finished)).then(
        () => onRevealEndRef.current?.(),
        () => undefined
      );
      timers.current.push(
        window.setTimeout(() => setLit(true), lettersEnd + WORDMARK_TIMING.statusAfter)
      );
      return;
    }

    if (previous === null || !motionOk) return;
    const last = nodes.length - 1;
    nodes.forEach((node, i) => {
      animations.current.push(
        (node as HTMLElement).animate(
          [{ transform: 'translateY(0%)' }, { transform: 'translateY(115%)' }],
          {
            duration: WORDMARK_TIMING.drop,
            delay: (last - i) * 20,
            easing: EASE_IN,
            fill: 'backwards',
          }
        )
      );
    });
    if (canAnimate(mirror)) {
      const from = mirror.getAnimations().length ? '0' : getComputedStyle(mirror).opacity;
      animations.current.push(
        mirror.animate([{ opacity: from === '0' ? 0 : from }, { opacity: 0 }], {
          duration: 200,
          easing: 'ease-out',
          fill: 'backwards',
        })
      );
    }
  }, [isRevealed, reduced, letters.length, lettersEnd]);

  React.useLayoutEffect(() => {
    if (!lit) return;
    const dot = dotRef.current;
    const halo = haloRef.current;
    const label = labelRef.current;
    const clocks = officeRefs.current.filter((node): node is HTMLSpanElement => !!node);
    if (reduced || !canAnimate(dot)) return;
    const local: Animation[] = [];
    local.push(
      dot.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], {
        duration: 200,
        easing: EASE,
        fill: 'backwards',
      })
    );
    if (canAnimate(label)) {
      local.push(
        label.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 320,
          delay: 120,
          easing: 'ease-out',
          fill: 'backwards',
        })
      );
    }
    clocks.forEach((clock, i) => {
      if (!canAnimate(clock)) return;
      local.push(
        clock.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], {
          duration: 380,
          delay: WORDMARK_TIMING.clocksAfter + i * 120,
          easing: EASE,
          fill: 'backwards',
        })
      );
    });
    if (canAnimate(halo)) {
      local.push(
        halo.animate(
          [
            { transform: 'scale(1)', opacity: 0.6 },
            { transform: 'scale(2.2)', opacity: 0 },
          ],
          {
            duration: 2400,
            delay: 400,
            iterations: Number.POSITIVE_INFINITY,
            easing: 'ease-out',
          }
        )
      );
    }
    return () => {
      for (const a of local) a.cancel();
    };
  }, [lit, reduced]);

  const officeKey = (offices ?? []).map((o) => o.timeZone).join('|');
  React.useEffect(() => {
    if (!officeKey) return;
    let timer = 0;
    const tick = () => {
      setNow(Date.now());
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 20);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [officeKey]);

  React.useEffect(
    () => () => {
      for (const a of animations.current) a.cancel();
      for (const timer of timers.current) window.clearTimeout(timer);
    },
    []
  );

  const glint = (index: number) => {
    setHover(index);
    const glyph = letterRefs.current[index]?.firstElementChild ?? null;
    if (reduced || !canAnimate(glyph) || glyph.getAnimations().length) return;
    glyph.animate([{ backgroundPosition: '0% 0%' }, { backgroundPosition: '100% 0%' }], {
      duration: 640,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    });
  };

  const subscribe = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!newsletter || mailStatus === 'sending' || mailStatus === 'done') return;
    const input = emailRef.current;
    const email = input?.value.trim() ?? '';
    if (!input || !input.checkValidity() || !email) {
      setMailStatus('invalid');
      return;
    }
    setMailStatus('sending');
    try {
      await newsletter.onSubscribe(email);
      setMailStatus('done');
    } catch {
      setMailStatus('idle');
    }
  };

  const tone = status?.tone ?? 'ok';
  const fontSize = metrics.fit ? `${metrics.fit}px` : BASE_FONT;
  const date = now ? new Date(now) : null;

  return (
    <footer
      {...rest}
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="wordmark-reveal-footer"
      data-revealed={isRevealed ? 'true' : 'false'}
      data-lit={lit ? 'true' : 'false'}
      data-reveal={reveal}
      className={`@container relative z-10 flex w-full flex-col text-[#F5F1E8] ${seamlessTop ? 'bg-transparent' : 'bg-black'} ${className}`}
    >
      {seamlessTop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.42) 16%, rgba(0,0,0,0.88) 36%, #000000 52%, #000000 100%)',
          }}
        />
      )}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-6 pt-16 sm:px-10 sm:pt-20 lg:px-14">
        {/* Top Directory Grid Matching the Official JBQ Footer */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Emblem + Blurb + KNOW MORE */}
          {brand && (
            <div data-brand className="lg:col-span-3">
              {brand.logoSrc ? (
                <img
                  src={brand.logoSrc}
                  alt={brand.name}
                  loading="lazy"
                  className="h-14 w-auto object-contain"
                />
              ) : (
                <div className="flex items-center gap-2.5">
                  {brand.mark && (
                    <span
                      aria-hidden="true"
                      className="inline-flex size-7 items-center justify-center text-[#C9A85C]"
                    >
                      {brand.mark}
                    </span>
                  )}
                  <span className="font-display text-base tracking-[0.16em] text-[#E7D095]">
                    {brand.name}
                  </span>
                </div>
              )}

              <p className="mt-5 max-w-[270px] text-xs leading-6 font-light text-[#D5CBB8]/85">
                {brand.blurb}
              </p>

              {brand.ctaLabel && brand.onCtaClick && (
                <button
                  type="button"
                  onClick={brand.onCtaClick}
                  className="mt-6 border border-white/30 px-7 py-2.5 text-[10px] font-medium tracking-[0.28em] text-[#F5F1E8] uppercase transition-all duration-300 hover:border-[#C9A85C] hover:bg-[#C9A85C] hover:text-black"
                >
                  {brand.ctaLabel}
                </button>
              )}

              {newsletter && (
                <form
                  data-newsletter
                  data-status={mailStatus}
                  noValidate
                  onSubmit={subscribe}
                  className="mt-7 flex items-stretch gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <label htmlFor={`${baseId}-email`} className="sr-only">
                      {newsletter.label ?? 'Email address'}
                    </label>
                    <input
                      ref={emailRef}
                      id={`${baseId}-email`}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={newsletter.placeholder ?? 'Private preview email'}
                      aria-invalid={mailStatus === 'invalid' ? 'true' : undefined}
                      disabled={mailStatus === 'done' || mailStatus === 'sending'}
                      onChange={() => {
                        if (mailStatus === 'invalid') setMailStatus('idle');
                      }}
                      className={`h-9 w-full min-w-0 border-b bg-transparent px-1 text-xs text-[#F5F1E8] outline-none transition-colors placeholder:text-[#A39A8B]/60 focus:border-[#C9A85C] disabled:opacity-60 ${
                        mailStatus === 'invalid' ? 'border-red-400' : 'border-white/20'
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    data-subscribe
                    className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 border border-[#C9A85C]/60 px-3.5 text-[10px] font-medium tracking-[0.2em] text-[#E7D095] uppercase transition-colors hover:bg-[#C9A85C] hover:text-black"
                  >
                    {mailStatus === 'sending' && (
                      <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
                    )}
                    {mailStatus === 'done' && (
                      <Check className="size-3.5 text-[#C9A85C]" aria-hidden="true" />
                    )}
                    {mailStatus === 'done'
                      ? (newsletter.doneLabel ?? 'Joined')
                      : (newsletter.buttonLabel ?? 'Join')}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Middle Columns: CATEGORIES, COLLECTIONS (2-col), INFO */}
          {columns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              data-column
              className={column.twoColumns ? 'sm:col-span-2 lg:col-span-3' : 'lg:col-span-2'}
            >
              <p className="inline-block border-b border-[#C9A85C]/70 pb-1.5 font-display text-xs tracking-[0.24em] text-[#C9A85C] uppercase">
                {column.title}
              </p>
              <ul
                className={`mt-5 gap-x-6 gap-y-2.5 ${
                  column.twoColumns ? 'grid grid-cols-2' : 'space-y-2.5'
                }`}
              >
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.onClick ? (
                      <button
                        type="button"
                        onClick={link.onClick}
                        className="text-left text-xs font-light text-[#E5DDD0]/85 transition-colors hover:text-[#E7D095]"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href ?? '#'}
                        className="inline-block text-xs font-light text-[#E5DDD0]/85 transition-colors hover:text-[#E7D095]"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Right Column: CONTACT US + Social Icons */}
          {contact && (
            <div className="lg:col-span-2">
              <p className="inline-block border-b border-[#C9A85C]/70 pb-1.5 font-display text-xs tracking-[0.24em] text-[#C9A85C] uppercase">
                {contact.title}
              </p>

              <div className="mt-5 space-y-1 text-xs font-light text-[#E5DDD0]/85">
                <p className="font-medium text-[#F5F1E8]">{contact.companyName}</p>
                {contact.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div className="mt-5 space-y-2.5 text-xs font-light text-[#E5DDD0]/85">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#E7D095]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#C9A85C]" strokeWidth={1.6} />
                  <span>{contact.email}</span>
                </a>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#E7D095]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#C9A85C]" strokeWidth={1.6} />
                  <span>{contact.phone}</span>
                </a>
              </div>

              {socials && socials.length > 0 && (
                <ul aria-label="Social links" className="mt-6 flex items-center gap-3">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        className="inline-flex size-8 items-center justify-center rounded-sm text-[#F5F1E8]/85 transition-colors hover:bg-white/[0.06] hover:text-[#E7D095] [&_svg]:size-4"
                      >
                        {social.icon}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Live Status & Global Atelier Clocks Band */}
        {(status || (offices && offices.length > 0)) && (
          <div
            data-band
            className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/[0.08] py-4 text-[11px]"
          >
            {status && (
              <p
                role="status"
                data-status-indicator
                data-tone={tone}
                className="flex items-center gap-2.5 tracking-[0.16em] text-[#D5CBB8] uppercase"
              >
                <span className="relative inline-flex size-2.5 items-center justify-center">
                  <span
                    ref={haloRef}
                    aria-hidden="true"
                    data-halo
                    className={`absolute inset-0 rounded-full ${TONE[tone]} ${
                      lit && !reduced ? '' : 'opacity-0'
                    }`}
                  />
                  <span
                    ref={dotRef}
                    data-dot
                    className={`relative size-2.5 rounded-full ${TONE[tone]}`}
                    style={{ transform: lit ? 'scale(1)' : 'scale(0)' }}
                  />
                </span>
                <span ref={labelRef} style={{ opacity: lit ? 1 : 0 }}>
                  {lit ? status.label : ''}
                </span>
              </p>
            )}

            {offices && offices.length > 0 && (
              <ul
                data-offices
                aria-label="Atelier local times"
                className="flex flex-wrap items-center gap-x-6 gap-y-1 tabular-nums text-[#A39A8B]"
              >
                {offices.map((office, i) => (
                  <li
                    key={office.timeZone + office.city}
                    data-office={office.timeZone}
                    className="overflow-hidden leading-5"
                  >
                    <span
                      ref={(node) => {
                        officeRefs.current[i] = node;
                      }}
                      className="inline-flex items-baseline gap-2 will-change-transform"
                      style={{ transform: lit ? 'translateY(0%)' : 'translateY(100%)' }}
                    >
                      <span className="text-[10px] tracking-[0.22em] uppercase">{office.city}</span>
                      <span data-office-time className="font-mono text-xs text-[#E7D095]">
                        {date ? formatOfficeTime(date, office.timeZone) : ''}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Monumental Rising Gold Wordmark + Mirror Reflection */}
        <div
          ref={wordmarkRef}
          data-wordmark
          role="img"
          aria-label={wordmark}
          onPointerLeave={() => setHover(-1)}
          className="relative mt-auto select-none pt-10 font-display font-medium leading-none tracking-[0.04em] [--glint:#FFF5D6] [--wm:#C9A85C]"
          style={{ fontSize }}
        >
          <div
            ref={rowRef}
            data-row
            className="relative flex justify-center whitespace-nowrap pb-[0.16em]"
            style={{
              clipPath: 'inset(-100% -4% 0px -4%)',
            }}
          >
            <span ref={contentRef} className="inline-block w-max">
              {letters.map((letter, i) => (
                <span
                  key={`${i}-${letter}`}
                  ref={(node) => {
                    letterRefs.current[i] = node;
                  }}
                  data-letter={i}
                  aria-hidden="true"
                  onPointerEnter={() => glint(i)}
                  className="inline-block will-change-transform"
                  style={{ transform: isRevealed ? 'translateY(0%)' : 'translateY(115%)' }}
                >
                  <span
                    data-glyph
                    className="inline-block px-[0.18em] -mx-[0.18em] pb-[0.18em] -mb-[0.18em] transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none"
                    style={{
                      transform: hover === i ? 'translateY(-6px)' : 'translateY(0px)',
                      color: 'var(--wm)',
                      backgroundImage:
                        'linear-gradient(105deg, #9A7831 0%, #C9A85C 42%, #FFF5D6 50%, #C9A85C 58%, #9A7831 100%)',
                      backgroundSize: '250% 100%',
                      backgroundPosition: '0% 0%',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {letter === ' ' ? '\u00A0' : letter}
                  </span>
                </span>
              ))}
              <span
                ref={probeRef}
                aria-hidden="true"
                data-baseline
                className="inline-block h-0 w-0 align-baseline"
              />
            </span>
          </div>

          {/* Fine Champagne-Gold Floor Line */}
          <div
            data-floor
            aria-hidden="true"
            className="relative h-px w-full bg-gradient-to-r from-transparent via-[#C9A85C]/55 to-transparent"
          />

          {/* Mirrored Gold Reflection */}
          {reflection && (
            <div
              ref={reflectionRef}
              data-reflection
              aria-hidden="true"
              className="relative overflow-hidden opacity-[0.16]"
              style={{
                height: '0.42em',
                maskImage: 'linear-gradient(to bottom, black 0%, transparent 92%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 92%)',
                opacity: isRevealed ? undefined : 0,
              }}
            >
              <div
                data-mirror-row
                className="flex justify-center whitespace-nowrap pt-[0.06em]"
                style={{ transform: 'scaleY(-1)' }}
              >
                <span className="inline-block w-max">
                  {letters.map((letter, i) => (
                    <span
                      key={`${i}-${letter}`}
                      data-mirror={i}
                      className="inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none"
                      style={{
                        transform: hover === i ? 'translateY(-6px)' : 'translateY(0px)',
                        color: '#C9A85C',
                        filter: 'blur(1px)',
                      }}
                    >
                      {letter === ' ' ? '\u00A0' : letter}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Copyright Strip (optional) */}
        {showLegal && (
          <div
            data-legal
            className="relative mt-4 flex items-center justify-center border-t border-[#C9A85C]/30 py-6 text-[11px] font-light tracking-[0.26em] text-[#D5CBB8]/85 uppercase"
          >
            <span>
              {copyrightText ?? `${new Date().getFullYear()} JEWELS BY QUEENIE — ALL RIGHTS RESERVED`}
            </span>

            {legal && legal.length > 0 && (
              <div className="ml-6 hidden items-center gap-4 sm:flex">
                {legal.map((item) => (
                  <a
                    key={item.label}
                    href={item.href ?? '#'}
                    className="text-[#A39A8B] transition-colors hover:text-[#E7D095]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="absolute right-0 flex h-8 w-8 items-center justify-center border border-white/15 bg-black text-[#E7D095] transition-colors hover:border-[#C9A85C] hover:text-[#F5E9C8]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </footer>
  );
}

export default WordmarkRevealFooter;
