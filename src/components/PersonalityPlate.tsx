import Link from './CrawlSafeLink';
import { ArrowUpRight } from 'lucide-react';

type PersonalityPlateProps = {
  typeName: string;
  description: string;
};

/**
 * Homepage cover plate: an editorial "inner landscape" illustration with a
 * featured INFP entry tucked underneath. Kept as inline SVG so the palette
 * stays in the same warm paper family as the rest of the page.
 */
const PersonalityPlate = ({ typeName, description }: PersonalityPlateProps) => (
  <div className="relative mx-auto w-full max-w-[520px] lg:mr-0">
    {/* Offset sheet behind the plate, like a print pulled slightly off-register. */}
    <div
      aria-hidden="true"
      className="absolute inset-0 translate-x-2.5 translate-y-3 rotate-[1.4deg] rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-deep)]"
    />

    <Link
      href="/type/infp"
      className="paper-card group relative block rounded-[3px] border border-[var(--line-strong)] p-4 shadow-[0_22px_45px_-32px_rgba(45,35,20,0.55)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
    >
      <div className="flex items-center justify-between gap-3 pb-3 text-[9px] uppercase tracking-[0.2em] text-[var(--muted)] sm:text-[10px]">
        <span>Plate 01 · The Inner Landscape</span>
        <span className="shrink-0 text-[var(--accent)]">No. 01</span>
      </div>

      <div
        className="overflow-hidden border border-[var(--ink)]/25 bg-[#eee2cd] p-1.5"
        style={{ borderRadius: '999px 999px 3px 3px' }}
      >
        <div className="overflow-hidden" style={{ borderRadius: '999px 999px 2px 2px' }}>
          <svg
            viewBox="0 0 560 440"
            className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            role="img"
            aria-label="An illustrated inner landscape: hills, a winding path and the four MBTI preference pairs."
          >
            <defs>
              <filter id="plate-grain" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" stitchTiles="stitch" result="noise" />
                <feColorMatrix in="noise" type="saturate" values="0" />
              </filter>
            </defs>

            {/* Sky and sun */}
            <rect width="560" height="440" fill="#eee2cd" />
            <circle cx="382" cy="132" r="104" fill="none" stroke="#ad4d27" strokeOpacity="0.12" />
            <circle cx="382" cy="132" r="85" fill="none" stroke="#ad4d27" strokeOpacity="0.22" />
            <circle cx="382" cy="132" r="67" fill="#ad4d27" />

            <g fill="none" stroke="#3d342a" strokeWidth="1.4" strokeLinecap="round" opacity="0.55">
              <path d="M288 94c5-5 9-5 13 0 4-5 8-5 13 0" />
              <path d="M252 118c4-4 7-4 10 0 3-4 6-4 10 0" />
              <path d="M450 86c4-4 7-4 10 0 3-4 7-4 10 0" />
            </g>

            {/* Distant ridge */}
            <path
              d="M0 262 C58 226 110 212 168 238 C218 260 256 232 308 224 C378 212 428 238 560 228 L560 440 L0 440 Z"
              fill="#c7b28b"
            />
            <path
              d="M0 262 C58 226 110 212 168 238 C218 260 256 232 308 224 C378 212 428 238 560 228"
              fill="none"
              stroke="#5c4b36"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <path
              d="M36 250 C74 230 108 224 142 236 M212 250 C246 238 274 226 310 238 M418 236 C458 222 500 226 536 236"
              fill="none"
              stroke="#6d5b43"
              strokeOpacity="0.22"
              strokeWidth="1"
            />

            {/* Rolling middle hills */}
            <path
              d="M0 300 C70 262 148 262 214 290 C282 256 350 268 398 290 C452 280 508 282 560 292 L560 440 L0 440 Z"
              fill="#98a080"
            />
            <path
              d="M0 300 C70 262 148 262 214 290 C282 256 350 268 398 290 C452 280 508 282 560 292"
              fill="none"
              stroke="#3f4a38"
              strokeOpacity="0.3"
              strokeWidth="1.2"
            />

            {/* A small house on the hill */}
            <g transform="translate(342 266)">
              <rect x="0" y="16" width="44" height="28" fill="#ead8bd" stroke="#3d342a" strokeOpacity="0.4" strokeWidth="1" />
              <path d="M-6 17 L22 -3 L50 17 Z" fill="#a64a28" />
              <rect x="31" y="0" width="5" height="11" fill="#6b4a36" />
              <rect x="8" y="27" width="9" height="17" fill="#3e4e43" />
              <rect x="26" y="24" width="10" height="10" fill="#f3e7d3" stroke="#3d342a" strokeOpacity="0.5" strokeWidth="0.9" />
            </g>

            {/* Midground trees */}
            <g fill="#53634f">
              <path d="M56 320 C45 333 44 351 56 365 C68 351 67 333 56 320 Z" />
              <path d="M84 330 C75 341 75 355 84 367 C93 355 93 341 84 330 Z" />
              <path d="M488 312 C478 324 477 341 488 354 C499 341 498 324 488 312 Z" />
              <path d="M514 324 C506 334 506 348 514 359 C522 348 522 334 514 324 Z" />
            </g>

            {/* Near hill */}
            <path
              d="M0 338 C78 306 150 302 218 326 C282 302 352 304 414 326 C462 320 512 324 560 318 L560 440 L0 440 Z"
              fill="#6c7d64"
            />
            <path
              d="M0 338 C78 306 150 302 218 326 C282 302 352 304 414 326 C462 320 512 324 560 318"
              fill="none"
              stroke="#2f3b30"
              strokeOpacity="0.3"
              strokeWidth="1.2"
            />

            {/* Winding path through the foreground */}
            <path
              d="M214 440 C240 410 296 397 280 372 C268 353 286 340 296 318 C302 304 292 298 298 290 L308 290 C306 300 318 308 312 324 C304 346 286 356 300 372 C322 396 306 414 332 440 Z"
              fill="#eee2cd"
            />
            <path
              d="M214 440 C240 410 296 397 280 372 C268 353 286 340 296 318 C302 304 292 298 298 290 M332 440 C306 414 322 396 300 372 C286 356 304 346 312 324 C318 308 306 300 308 290"
              fill="none"
              stroke="#3d342a"
              strokeOpacity="0.26"
              strokeWidth="1"
            />

            {/* Foreground slope */}
            <path
              d="M0 386 C86 356 156 364 226 380 C298 356 378 352 448 372 C490 378 526 374 560 368 L560 440 L0 440 Z"
              fill="#3e4e43"
            />
            <path
              d="M0 386 C86 356 156 364 226 380 C298 356 378 352 448 372 C490 378 526 374 560 368"
              fill="none"
              stroke="#1f2a23"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />

            {/* Dotted route linking the four preference pairs */}
            <path
              d="M118 244 C170 226 210 276 262 292 C316 308 360 300 412 322 C438 334 446 360 442 374"
              fill="none"
              stroke="#2c2821"
              strokeOpacity="0.55"
              strokeWidth="1.3"
              strokeDasharray="3 6"
              strokeLinecap="round"
            />

            {/* Foreground botanicals */}
            <g>
              <g fill="none" stroke="#24322a" strokeWidth="1.5" strokeLinecap="round">
                <path d="M34 440 C44 418 56 402 72 388" />
                <path d="M45 424 C38 416 36 406 40 396" />
                <path d="M55 410 C64 410 72 404 77 394" />
                <path d="M60 402 C54 394 52 386 54 378" />
              </g>
              <g fill="#7f9178">
                <ellipse cx="40" cy="397" rx="4" ry="8" transform="rotate(-28 40 397)" />
                <ellipse cx="74" cy="395" rx="4" ry="8" transform="rotate(42 74 395)" />
                <ellipse cx="54" cy="379" rx="3.5" ry="7" transform="rotate(8 54 379)" />
                <ellipse cx="66" cy="388" rx="3.5" ry="7" transform="rotate(55 66 388)" />
              </g>
              <g fill="none" stroke="#b08a55" strokeWidth="1.3" strokeLinecap="round" opacity="0.9">
                <path d="M512 440 C508 418 512 400 526 384" />
                <path d="M518 418 C524 414 530 414 536 417" />
                <path d="M520 402 C527 398 533 398 539 401" />
                <path d="M524 392 C518 386 514 384 510 384" />
                <path d="M486 440 C486 428 482 420 474 412" />
                <path d="M486 430 C492 426 496 425 501 426" />
              </g>
            </g>

            {/* Grasses and stones on the dark slope */}
            <g fill="none" stroke="#a9b39f" strokeOpacity="0.42" strokeWidth="1.1" strokeLinecap="round">
              <path d="M176 404c1-7 3-11 6-15m-6 15c-1-5-3-9-6-12m6 12c3-4 6-6 10-8" />
              <path d="M386 398c1-6 3-10 5-13m-5 13c-1-5-3-8-5-11m5 11c3-4 5-5 9-7" />
              <path d="M346 414c1-5 2-8 4-11m-4 11c-1-4-2-7-4-9m4 9c2-3 4-4 7-6" />
            </g>
            <g fill="#2e3d34" stroke="#1e2922" strokeOpacity="0.5" strokeWidth="0.8">
              <ellipse cx="224" cy="410" rx="13" ry="5" />
              <ellipse cx="238" cy="414" rx="7" ry="3.5" />
              <ellipse cx="366" cy="408" rx="10" ry="4" />
            </g>

            {/* The four preference pairs, placed like map markers */}
            <g fontFamily='"Segoe UI", "Helvetica Neue", Arial, sans-serif' fontSize="10.5" fontWeight="600" letterSpacing="0.06em" fill="#2c2821" textAnchor="middle">
              <g transform="translate(118 244)">
                <circle r="18" fill="#f7f0e2" stroke="#3d342a" strokeOpacity="0.65" />
                <text y="3.8">E / I</text>
              </g>
              <g transform="translate(262 292)">
                <circle r="18" fill="#f7f0e2" stroke="#3d342a" strokeOpacity="0.65" />
                <text y="3.8">S / N</text>
              </g>
              <g transform="translate(412 322)">
                <circle r="18" fill="#f7f0e2" stroke="#3d342a" strokeOpacity="0.65" />
                <text y="3.8">T / F</text>
              </g>
              <g transform="translate(442 374)">
                <circle r="18" fill="#f7f0e2" stroke="#3d342a" strokeOpacity="0.65" />
                <text y="3.8">J / P</text>
              </g>
            </g>

            {/* Print grain over the illustration */}
            <rect width="560" height="440" filter="url(#plate-grain)" opacity="0.055" />
          </svg>
        </div>
      </div>

      <div className="flex items-end justify-between gap-4 px-1 pb-1 pt-5 sm:gap-6">
        <div className="min-w-0 shrink-0">
          <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[var(--accent)] sm:text-[10px]">
            Editor&apos;s pick
          </p>
          <p className="mt-2 font-display text-[2.7rem] leading-none tracking-[-0.03em] text-[var(--ink)]">INFP</p>
          <p className="mt-2.5 text-sm text-[var(--muted)]">{typeName}</p>
        </div>
        <div className="min-w-0 flex-1 pb-0.5 text-right">
          <p className="line-clamp-3 text-[12.5px] leading-6 text-[var(--muted)] sm:text-[13px]">{description}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
            Read
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>

    {/* Round printer's seal */}
    <div
      aria-hidden="true"
      className="absolute -left-3 top-[46%] flex h-[4.5rem] w-[4.5rem] -rotate-[7deg] flex-col items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--paper)] text-[var(--accent)] shadow-[inset_0_0_0_3px_var(--paper),inset_0_0_0_4px_var(--accent)] sm:-left-5 sm:h-[4.75rem] sm:w-[4.75rem]"
    >
      <span className="font-display text-[1.5rem] leading-none">16</span>
      <span className="mt-1 text-[7.5px] font-semibold tracking-[0.22em]">TYPES</span>
    </div>
  </div>
);

export default PersonalityPlate;
