import { useEffect, useMemo, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import countriesAtlas from 'world-atlas/countries-50m.json';
import type { Language } from '../context/LanguageContext';

export type JeMapMetric = {
  label: string;
  labelPt: string;
  value: number;
  plus?: boolean;
};

export type JeMapStage = {
  id: 'world' | 'europe' | 'portugal';
  name: string;
  namePt: string;
  metrics: JeMapMetric[];
  footnote?: string;
  footnotePt?: string;
};

export const JE_MAP_STAGES: JeMapStage[] = [
  {
    id: 'world',
    name: 'World',
    namePt: 'Mundo',
    metrics: [
      { label: 'Junior Enterprises', labelPt: 'Júnior Empresas', value: 2100 },
      { label: 'Junior Entrepreneurs', labelPt: 'Júnior Empresários', value: 80000 },
      { label: 'Projects per year', labelPt: 'Projetos por ano', value: 27000 },
    ],
  },
  {
    id: 'europe',
    name: 'Europe',
    namePt: 'Europa',
    metrics: [
      { label: 'Junior Enterprises', labelPt: 'Júnior Empresas', value: 280 },
      { label: 'Junior Entrepreneurs', labelPt: 'Júnior Empresários', value: 34000 },
      { label: 'Projects per year', labelPt: 'Projetos por ano', value: 5000, plus: true },
    ],
  },
  {
    id: 'portugal',
    name: 'Portugal',
    namePt: 'Portugal',
    metrics: [
      { label: 'Junior Enterprises', labelPt: 'Júnior Empresas', value: 26 },
      { label: 'Junior Entrepreneurs', labelPt: 'Júnior Empresários', value: 1400, plus: true },
      { label: 'Projects per year', labelPt: 'Projetos por ano', value: 475 },
    ],
    footnote: "CCL is one of Portugal's 26 Junior Enterprises.",
    footnotePt: 'A CCL é uma das 26 Júnior Empresas de Portugal.',
  },
];

// ISO 3166-1 numeric IDs matching world-atlas/countries-50m.json
const PORTUGAL_ID = '620';

const EUROPE_OTHER_IDS = new Set<string>([
  '724', // Spain
  '250', // France
  '056', // Belgium
  '528', // Netherlands
  '442', // Luxembourg
  '276', // Germany
  '756', // Switzerland
  '040', // Austria
  '380', // Italy
  '208', // Denmark
  '752', // Sweden
  '616', // Poland
  '642', // Romania
  '826', // United Kingdom
  '372', // Ireland
]);

const WORLD_NON_EUROPE_IDS = new Set<string>([
  // Americas
  '124', // Canada
  '840', // United States
  '484', // Mexico
  '170', // Colombia
  '862', // Venezuela
  '218', // Ecuador
  '604', // Peru
  '076', // Brazil
  '068', // Bolivia
  '600', // Paraguay
  '152', // Chile
  '032', // Argentina
  '858', // Uruguay
  // Africa
  '504', // Morocco
  '012', // Algeria
  '788', // Tunisia
  '434', // Libya
  '818', // Egypt
  '686', // Senegal
  '384', // Côte d'Ivoire
  '120', // Cameroon
  '266', // Gabon
  '178', // Republic of the Congo
  '180', // DR Congo
  '508', // Mozambique
  '710', // South Africa
  // Asia & Oceania
  '368', // Iraq
  '356', // India
  '156', // China
  '104', // Myanmar
  '036', // Australia
]);

const ANTARCTICA_ID = '010';

const COLOR_CCL_BLUE = '#053B5A';
const COLOR_UNSELECTED = '#E5E7EB';
// ~25% opacity CCL blue (#053B5A) composited over white (#FFFFFF)
const COLOR_CCL_TINT_25 = '#C0CFD7';
// Light grey with a soft CCL blue tint for Stage 3 background countries
const COLOR_PORTUGAL_BG_TINT = '#DCE4EA';

type CountryPathGroups = {
  other: { id: string; d: string }[];
  world: { id: string; d: string }[];
  europe: { id: string; d: string }[];
  portugal: { id: string; d: string }[];
  worldBounds: [[number, number], [number, number]];
  mobileWorldBounds: [[number, number], [number, number]];
  europeBounds: [[number, number], [number, number]];
  mobileEuropeBounds: [[number, number], [number, number]];
  portugalBounds: [[number, number], [number, number]];
};

type CameraPose = {
  cx: number;
  cy: number;
  k: number;
  targetCx: number;
  targetCy: number;
};

type StageFills = {
  other: string;
  world: string;
  europe: string;
  portugal: string;
};

let cachedMapData: CountryPathGroups | null = null;

function getMapData(): CountryPathGroups {
  if (cachedMapData) return cachedMapData;

  const topology = countriesAtlas as unknown as Topology<{
    countries: GeometryCollection<{ name?: string }>;
  }>;
  const fc = feature(
    topology,
    topology.objects.countries
  ) as unknown as FeatureCollection<Geometry, { name?: string }>;

  const projection = geoNaturalEarth1().scale(180).translate([0, 0]);
  const pathGenerator = geoPath(projection);

  const filteredFeatures: Feature<Geometry, { name?: string }>[] = [];
  const other: { id: string; d: string }[] = [];
  const world: { id: string; d: string }[] = [];
  const europe: { id: string; d: string }[] = [];
  const portugal: { id: string; d: string }[] = [];

  fc.features.forEach((f, idx) => {
    const rawId = f.id !== undefined && f.id !== null ? String(f.id).padStart(3, '0') : `f-${idx}`;
    if (rawId === ANTARCTICA_ID) return;

    const d = pathGenerator(f);
    if (!d) return;

    filteredFeatures.push(f);
    const item = { id: `${rawId}-${idx}`, d };

    if (rawId === PORTUGAL_ID) {
      portugal.push(item);
    } else if (EUROPE_OTHER_IDS.has(rawId)) {
      europe.push(item);
    } else if (WORLD_NON_EUROPE_IDS.has(rawId)) {
      world.push(item);
    } else {
      other.push(item);
    }
  });

  const worldBounds = pathGenerator.bounds({
    type: 'FeatureCollection',
    features: filteredFeatures,
  });

  // Mobile Stage 1 (World): Atlantic-centered view with Americas on left and Europe & Africa on right
  const mobWorldNW = projection([-100, 62]) ?? [-270, -145];
  const mobWorldSE = projection([35, -45]) ?? [100, 125];
  const mobileWorldBounds: [[number, number], [number, number]] = [
    [Math.min(mobWorldNW[0], mobWorldSE[0]), Math.min(mobWorldNW[1], mobWorldSE[1])],
    [Math.max(mobWorldNW[0], mobWorldSE[0]), Math.max(mobWorldNW[1], mobWorldSE[1])],
  ];

  // Desktop Europe bounding box covering Ireland/Portugal to Romania/Sweden cleanly
  const euNW = projection([-11.5, 69.5]) ?? [-40, -160];
  const euSE = projection([31.5, 34.5]) ?? [100, -50];
  const europeBounds: [[number, number], [number, number]] = [
    [Math.min(euNW[0], euSE[0]), Math.min(euNW[1], euSE[1])],
    [Math.max(euNW[0], euSE[0]), Math.max(euNW[1], euSE[1])],
  ];

  // Mobile Stage 2 (Europe): Western & Central Europe from Ireland to Romania, southern Sweden to Spain/Italy
  const mobEuNW = projection([-10.8, 60.5]) ?? [-32, -148];
  const mobEuSE = projection([30.2, 35.5]) ?? [90, -82];
  const mobileEuropeBounds: [[number, number], [number, number]] = [
    [Math.min(mobEuNW[0], mobEuSE[0]), Math.min(mobEuNW[1], mobEuSE[1])],
    [Math.max(mobEuNW[0], mobEuSE[0]), Math.max(mobEuNW[1], mobEuSE[1])],
  ];

  // Mainland Portugal bounding box so Portugal fills most of the viewport height
  const ptNW = projection([-9.58, 42.18]) ?? [-28, -118];
  const ptSE = projection([-6.15, 36.92]) ?? [-17, -100];
  const portugalBounds: [[number, number], [number, number]] = [
    [Math.min(ptNW[0], ptSE[0]), Math.min(ptNW[1], ptSE[1])],
    [Math.max(ptNW[0], ptSE[0]), Math.max(ptNW[1], ptSE[1])],
  ];

  cachedMapData = {
    other,
    world,
    europe,
    portugal,
    worldBounds,
    mobileWorldBounds,
    europeBounds,
    mobileEuropeBounds,
    portugalBounds,
  };
  return cachedMapData;
}

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function lerpHex(hexA: string, hexB: string, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const [r1, g1, b1] = parseHex(hexA);
  const [r2, g2, b2] = parseHex(hexB);
  const r = Math.round(r1 + (r2 - r1) * clamped);
  const g = Math.round(g1 + (g2 - g1) * clamped);
  const b = Math.round(b1 + (b2 - b1) * clamped);
  return `rgb(${r}, ${g}, ${b})`;
}

function smoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

type ScrollPhaseState = {
  stageFloat: number;
  cardStage: 0 | 1 | 2 | null;
  cardOpacity: number;
};

/**
 * Splits normalized scroll progress [0..1] into sequential, non-overlapping phases:
 *   0.00 - 0.13 : World hold (card fully visible)
 *   0.13 - 0.20 : World card fades out completely
 *   0.20 - 0.39 : Map zooms World -> Europe (no card visible)
 *   0.39 - 0.46 : Europe card fades in
 *   0.46 - 0.56 : Europe hold (card fully visible)
 *   0.56 - 0.63 : Europe card fades out completely
 *   0.63 - 0.82 : Map zooms Europe -> Portugal (no card visible)
 *   0.82 - 0.89 : Portugal card fades in
 *   0.89 - 1.00 : Portugal hold (card fully visible)
 * Because every output is a pure function of scroll progress, scrolling up plays in exact reverse.
 */
function computeScrollPhase(progress: number): ScrollPhaseState {
  const p = Math.max(0, Math.min(1, progress));

  if (p <= 0.13) {
    return { stageFloat: 0, cardStage: 0, cardOpacity: 1 };
  }
  if (p < 0.2) {
    const t = smoothstep((p - 0.13) / (0.2 - 0.13));
    return { stageFloat: 0, cardStage: 0, cardOpacity: 1 - t };
  }
  if (p <= 0.39) {
    const t = smoothstep((p - 0.2) / (0.39 - 0.2));
    return { stageFloat: t, cardStage: null, cardOpacity: 0 };
  }
  if (p < 0.46) {
    const t = smoothstep((p - 0.39) / (0.46 - 0.39));
    return { stageFloat: 1, cardStage: 1, cardOpacity: t };
  }
  if (p <= 0.56) {
    return { stageFloat: 1, cardStage: 1, cardOpacity: 1 };
  }
  if (p < 0.63) {
    const t = smoothstep((p - 0.56) / (0.63 - 0.56));
    return { stageFloat: 1, cardStage: 1, cardOpacity: 1 - t };
  }
  if (p <= 0.82) {
    const t = smoothstep((p - 0.63) / (0.82 - 0.63));
    return { stageFloat: 1 + t, cardStage: null, cardOpacity: 0 };
  }
  if (p < 0.89) {
    const t = smoothstep((p - 0.82) / (0.89 - 0.82));
    return { stageFloat: 2, cardStage: 2, cardOpacity: t };
  }
  return { stageFloat: 2, cardStage: 2, cardOpacity: 1 };
}

function computeCameraForBounds(
  bounds: [[number, number], [number, number]],
  rect: [number, number, number, number]
): CameraPose {
  const [[x0, y0], [x1, y1]] = bounds;
  const [left, top, right, bottom] = rect;
  const boxW = Math.max(1, x1 - x0);
  const boxH = Math.max(1, y1 - y0);
  const targetW = Math.max(1, right - left);
  const targetH = Math.max(1, bottom - top);
  const k = Math.min(targetW / boxW, targetH / boxH);
  return {
    cx: (x0 + x1) / 2,
    cy: (y0 + y1) / 2,
    k,
    targetCx: (left + right) / 2,
    targetCy: (top + bottom) / 2,
  };
}

function getStageCameras(
  data: CountryPathGroups,
  width: number,
  height: number,
  mobileTopPad = 74,
  mobileCardOccupiedBottom = 272
): [CameraPose, CameraPose, CameraPose] {
  const isMobile = width < 768;

  if (isMobile) {
    // Frame highlighted regions in the visible area above the bottom card (card occupied height + 24px padding)
    const bottomEdge = Math.max(
      mobileTopPad + 140,
      height - (mobileCardOccupiedBottom + 24)
    );

    const worldCam = computeCameraForBounds(data.mobileWorldBounds, [
      width * 0.01,
      mobileTopPad,
      width * 0.99,
      bottomEdge,
    ]);
    const europeCam = computeCameraForBounds(data.mobileEuropeBounds, [
      width * 0.02,
      mobileTopPad + 4,
      width * 0.98,
      bottomEdge,
    ]);
    const portugalCam = computeCameraForBounds(data.portugalBounds, [
      width * 0.08,
      mobileTopPad + 10,
      width * 0.92,
      bottomEdge,
    ]);
    return [worldCam, europeCam, portugalCam];
  }

  // Desktop: floating card sits on the right side (~340px + margin) — unchanged
  const openRightEdge = Math.max(width * 0.56, width - 410);

  const worldCam = computeCameraForBounds(data.worldBounds, [
    width * 0.02,
    height * 0.07,
    width * 0.96,
    height * 0.90,
  ]);
  const europeCam = computeCameraForBounds(data.europeBounds, [
    width * 0.04,
    height * 0.08,
    openRightEdge,
    height * 0.89,
  ]);
  const portugalCam = computeCameraForBounds(data.portugalBounds, [
    width * 0.06,
    height * 0.09,
    openRightEdge,
    height * 0.88,
  ]);
  return [worldCam, europeCam, portugalCam];
}

function interpolateCamera(a: CameraPose, b: CameraPose, t: number): string {
  const u = Math.max(0, Math.min(1, t));
  const k = a.k * Math.pow(b.k / a.k, u);

  // Inverse-scale weighting ensures the zoom target glides straight into frame without drifting off-screen
  let panWeight = u;
  if (Math.abs(b.k - a.k) > 1e-4) {
    panWeight = (1 / a.k - 1 / k) / (1 / a.k - 1 / b.k);
  }

  const cx = a.cx + (b.cx - a.cx) * panWeight;
  const cy = a.cy + (b.cy - a.cy) * panWeight;
  const targetCx = a.targetCx + (b.targetCx - a.targetCx) * u;
  const targetCy = a.targetCy + (b.targetCy - a.targetCy) * u;

  const tx = targetCx - cx * k;
  const ty = targetCy - cy * k;
  return `translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${k.toFixed(4)})`;
}

function computeCameraTransform(
  cameras: [CameraPose, CameraPose, CameraPose],
  stageFloat: number
): string {
  if (stageFloat <= 1) {
    return interpolateCamera(cameras[0], cameras[1], stageFloat);
  }
  return interpolateCamera(cameras[1], cameras[2], stageFloat - 1);
}

function computeStageFills(stageFloat: number): StageFills {
  if (stageFloat <= 1) {
    const t = Math.max(0, Math.min(1, stageFloat));
    return {
      other: COLOR_UNSELECTED,
      world: lerpHex(COLOR_CCL_BLUE, COLOR_CCL_TINT_25, t),
      europe: COLOR_CCL_BLUE,
      portugal: COLOR_CCL_BLUE,
    };
  }
  const t = Math.max(0, Math.min(1, stageFloat - 1));
  return {
    other: lerpHex(COLOR_UNSELECTED, COLOR_PORTUGAL_BG_TINT, t),
    world: lerpHex(COLOR_CCL_TINT_25, COLOR_PORTUGAL_BG_TINT, t),
    europe: lerpHex(COLOR_CCL_BLUE, COLOR_PORTUGAL_BG_TINT, t),
    portugal: COLOR_CCL_BLUE,
  };
}

function formatStatNumber(
  value: number,
  plus: boolean | undefined,
  lang: Language
): string {
  const separator = lang === 'pt' ? '\u00A0' : ',';
  const formatted = String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return plus ? `${formatted}+` : formatted;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function AnimatedStatValue({
  target,
  plus,
  lang,
  triggerKey,
  animate,
}: {
  target: number;
  plus?: boolean;
  lang: Language;
  triggerKey: string;
  animate: boolean;
}) {
  const [displayValue, setDisplayValue] = useState<number>(animate ? 0 : target);

  useEffect(() => {
    if (!animate) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const duration = 680;
    const startTime = performance.now();

    setDisplayValue(0);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, triggerKey, animate]);

  return <>{formatStatNumber(displayValue, plus, lang)}</>;
}

function StatsCard({
  stage,
  lang,
  animateNumbers,
  triggerKey,
}: {
  stage: JeMapStage;
  lang: Language;
  animateNumbers: boolean;
  triggerKey: string;
}) {
  const title = lang === 'pt' ? stage.namePt : stage.name;
  const footnote = lang === 'pt' ? stage.footnotePt : stage.footnote;

  return (
    <div>
      <h3
        className="text-xl sm:text-2xl font-bold tracking-tight text-[#053B5A]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}
      </h3>

      <dl className="mt-4 divide-y divide-slate-100">
        {stage.metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
          >
            <dt className="text-xs sm:text-sm font-medium text-slate-500">
              {lang === 'pt' ? metric.labelPt : metric.label}
            </dt>
            <dd
              className="text-base sm:text-lg font-bold tracking-tight text-[#053B5A] tabular-nums shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <AnimatedStatValue
                target={metric.value}
                plus={metric.plus}
                lang={lang}
                triggerKey={triggerKey}
                animate={animateNumbers}
              />
            </dd>
          </div>
        ))}
      </dl>

      {footnote && (
        <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
          {footnote}
        </p>
      )}
    </div>
  );
}

function StaticStageBlock({
  stageIndex,
  lang,
  mapData,
}: {
  stageIndex: 0 | 1 | 2;
  lang: Language;
  mapData: CountryPathGroups;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 1080, height: 540 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(entry.contentRect.height);
      if (w > 0 && h > 0) setSize({ width: w, height: h });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stage = JE_MAP_STAGES[stageIndex];
  const cameras = useMemo(
    () => getStageCameras(mapData, size.width, size.height, 14, 224),
    [mapData, size.width, size.height]
  );
  const transform = computeCameraTransform(cameras, stageIndex);
  const fills = computeStageFills(stageIndex);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[640px] md:h-[580px] bg-white overflow-hidden border-t border-slate-100 first:border-t-0"
    >
      <svg
        width={size.width}
        height={size.height}
        viewBox={`0 0 ${size.width} ${size.height}`}
        aria-hidden="true"
        className="block w-full h-full pointer-events-none select-none"
      >
        <g transform={transform}>
          <g fill={fills.other} stroke="#FFFFFF" strokeWidth={0.75}>
            {mapData.other.map((p) => (
              <path key={p.id} d={p.d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          <g fill={fills.world} stroke="#FFFFFF" strokeWidth={0.75}>
            {mapData.world.map((p) => (
              <path key={p.id} d={p.d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          <g fill={fills.europe} stroke="#FFFFFF" strokeWidth={0.75}>
            {mapData.europe.map((p) => (
              <path key={p.id} d={p.d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          <g fill={fills.portugal} stroke="#FFFFFF" strokeWidth={0.75}>
            {mapData.portugal.map((p) => (
              <path key={p.id} d={p.d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        </g>
      </svg>

      <div className="absolute inset-x-[18px] bottom-4 min-h-[204px] flex flex-col justify-center md:block md:min-h-0 md:inset-x-auto md:bottom-auto md:right-8 lg:right-14 md:top-1/2 md:-translate-y-1/2 md:w-[330px] lg:w-[356px] rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-200/80 shadow-[0_18px_48px_-14px_rgba(5,59,90,0.18)] px-5 py-5 sm:px-6 sm:py-6">
        <StatsCard
          stage={stage}
          lang={lang}
          animateNumbers={false}
          triggerKey={`static-${stage.id}`}
        />
      </div>
    </div>
  );
}

export function JuniorEnterprisesScrollMap({ lang }: { lang: Language }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const mapData = useMemo(() => getMapData(), []);

  const outerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const cameraGroupRef = useRef<SVGGElement | null>(null);
  const otherLayerRef = useRef<SVGGElement | null>(null);
  const worldLayerRef = useRef<SVGGElement | null>(null);
  const europeLayerRef = useRef<SVGGElement | null>(null);
  const portugalLayerRef = useRef<SVGGElement | null>(null);
  const cardWrapperRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLDivElement | null>(null);

  const [size, setSize] = useState({ width: 1200, height: 680 });
  const [mobileCardClearance, setMobileCardClearance] = useState(272);
  const [displayedStage, setDisplayedStage] = useState<0 | 1 | 2>(0);
  const [countUpRun, setCountUpRun] = useState<number>(0);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const visibleCardStageRef = useRef<0 | 1 | 2 | null>(0);
  const lastStageFloatRef = useRef<number>(0);
  const lastCardOpacityRef = useRef<number>(1);
  const camerasRef = useRef<[CameraPose, CameraPose, CameraPose]>(
    getStageCameras(mapData, 1200, 680)
  );

  // Measure sticky viewport and mobile bottom card clearance so framed countries never hide behind the card
  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = viewportRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const updateMeasurements = (w: number, h: number) => {
      if (w > 0 && h > 0) {
        setSize((prev) =>
          prev.width === w && prev.height === h ? prev : { width: w, height: h }
        );
      }
      if (w < 768 && cardWrapperRef.current) {
        const vpRect = el.getBoundingClientRect();
        const cardRect = cardWrapperRef.current.getBoundingClientRect();
        const occupiedBottom = Math.round(vpRect.bottom - cardRect.top);
        if (occupiedBottom > 120 && occupiedBottom < h * 0.6) {
          setMobileCardClearance((prev) =>
            Math.abs(prev - occupiedBottom) > 6 ? occupiedBottom : prev
          );
        }
      }
    };

    const rect = el.getBoundingClientRect();
    updateMeasurements(Math.round(rect.width), Math.round(rect.height));

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      updateMeasurements(
        Math.round(entry.contentRect.width),
        Math.round(entry.contentRect.height)
      );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [prefersReducedMotion]);

  const cameras = useMemo(
    () => getStageCameras(mapData, size.width, size.height, 74, mobileCardClearance),
    [mapData, size.width, size.height, mobileCardClearance]
  );
  camerasRef.current = cameras;

  // Trigger initial Stage 1 count-up once the map scrolls into view
  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = outerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  // Scroll-driven camera pan/zoom & country color interpolation
  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;

    const syncToScroll = () => {
      rafId = 0;
      const outer = outerRef.current;
      const viewport = viewportRef.current;
      if (!outer || !viewport) return;

      const outerRect = outer.getBoundingClientRect();
      const viewportRect = viewport.getBoundingClientRect();
      const stickyOffset = viewportRect.top - outerRect.top;
      const maxScroll = Math.max(1, outerRect.height - viewportRect.height);
      const progress = Math.max(0, Math.min(1, stickyOffset / maxScroll));
      const phase = computeScrollPhase(progress);
      lastStageFloatRef.current = phase.stageFloat;
      lastCardOpacityRef.current = phase.cardOpacity;

      const transform = computeCameraTransform(camerasRef.current, phase.stageFloat);
      const fills = computeStageFills(phase.stageFloat);

      if (cameraGroupRef.current) {
        cameraGroupRef.current.setAttribute('transform', transform);
      }
      if (otherLayerRef.current) {
        otherLayerRef.current.setAttribute('fill', fills.other);
      }
      if (worldLayerRef.current) {
        worldLayerRef.current.setAttribute('fill', fills.world);
      }
      if (europeLayerRef.current) {
        europeLayerRef.current.setAttribute('fill', fills.europe);
      }
      if (portugalLayerRef.current) {
        portugalLayerRef.current.setAttribute('fill', fills.portugal);
      }
      if (cardWrapperRef.current) {
        cardWrapperRef.current.style.opacity = String(phase.cardOpacity);
        cardWrapperRef.current.style.visibility =
          phase.cardOpacity <= 0.002 ? 'hidden' : 'visible';
        cardWrapperRef.current.style.pointerEvents =
          phase.cardOpacity <= 0.05 ? 'none' : 'auto';
      }
      if (arrowRef.current) {
        const arrowOpacity =
          progress > 0.9 ? Math.max(0, 1 - (progress - 0.9) / 0.08) : 1;
        arrowRef.current.style.opacity = String(arrowOpacity);
      }

      const prevCardStage = visibleCardStageRef.current;
      if (phase.cardStage !== prevCardStage) {
        visibleCardStageRef.current = phase.cardStage;
        if (phase.cardStage !== null) {
          setDisplayedStage(phase.cardStage);
          setCountUpRun((n) => n + 1);
        }
      }
    };

    const scheduleSync = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncToScroll);
      }
    };

    // Apply immediately on mount and resize
    syncToScroll();

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [prefersReducedMotion, size.width, size.height, mobileCardClearance]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-label={
          lang === 'pt'
            ? 'Mapa da rede Junior Enterprise: Mundo, Europa e Portugal'
            : 'Junior Enterprise network map: World, Europe, and Portugal'
        }
        className="mt-4 sm:mt-8 bg-white"
      >
        <StaticStageBlock stageIndex={0} lang={lang} mapData={mapData} />
        <StaticStageBlock stageIndex={1} lang={lang} mapData={mapData} />
        <StaticStageBlock stageIndex={2} lang={lang} mapData={mapData} />
      </div>
    );
  }

  const renderTransform = computeCameraTransform(cameras, lastStageFloatRef.current);
  const renderFills = computeStageFills(lastStageFloatRef.current);
  const currentStage = JE_MAP_STAGES[displayedStage];
  const renderCardOpacity = lastCardOpacityRef.current;

  return (
    <div
      ref={outerRef}
      aria-label={
        lang === 'pt'
          ? 'Mapa interativo da rede Junior Enterprise: Mundo, Europa e Portugal'
          : 'Scroll-driven Junior Enterprise network map: World, Europe, and Portugal'
      }
      className="relative mt-4 sm:mt-8 h-[460vh] w-full bg-white"
    >
      {/* Pinned full-viewport stage: 100svh full-bleed on mobile, below sticky header on desktop */}
      <div
        ref={viewportRef}
        className="sticky top-0 h-[100svh] md:top-[64px] md:h-[calc(100svh-64px)] w-full overflow-hidden bg-white"
      >
        {/* Full-width background map (drag & zoom disabled — scroll controls only) */}
        <svg
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          aria-hidden="true"
          className="block w-full h-full pointer-events-none select-none"
        >
          <g ref={cameraGroupRef} transform={renderTransform}>
            <g
              ref={otherLayerRef}
              fill={renderFills.other}
              stroke="#FFFFFF"
              strokeWidth={0.75}
            >
              {mapData.other.map((p) => (
                <path key={p.id} d={p.d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
            <g
              ref={worldLayerRef}
              fill={renderFills.world}
              stroke="#FFFFFF"
              strokeWidth={0.75}
            >
              {mapData.world.map((p) => (
                <path key={p.id} d={p.d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
            <g
              ref={europeLayerRef}
              fill={renderFills.europe}
              stroke="#FFFFFF"
              strokeWidth={0.75}
            >
              {mapData.europe.map((p) => (
                <path key={p.id} d={p.d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
            <g
              ref={portugalLayerRef}
              fill={renderFills.portugal}
              stroke="#FFFFFF"
              strokeWidth={0.75}
            >
              {mapData.portugal.map((p) => (
                <path key={p.id} d={p.d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          </g>
        </svg>

        {/* Floating White Stats Card: fades out completely before zoom, fades in after zoom finishes */}
        <div
          ref={cardWrapperRef}
          aria-live="polite"
          style={{
            opacity: renderCardOpacity,
            visibility: renderCardOpacity <= 0.002 ? 'hidden' : 'visible',
            pointerEvents: renderCardOpacity <= 0.05 ? 'none' : 'auto',
          }}
          className="absolute inset-x-[18px] bottom-[68px] min-h-[204px] flex flex-col justify-center md:block md:min-h-0 md:inset-x-auto md:bottom-auto md:right-8 lg:right-14 md:top-1/2 md:-translate-y-1/2 md:w-[330px] lg:w-[356px] rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-200/80 shadow-[0_18px_48px_-14px_rgba(5,59,90,0.18)] px-5 py-5 sm:px-6 sm:py-6 will-change-[opacity]"
        >
          <StatsCard
            stage={currentStage}
            lang={lang}
            animateNumbers={hasEnteredView}
            triggerKey={`${currentStage.id}-${countUpRun}-${hasEnteredView ? 'in' : 'out'}`}
          />
        </div>

        {/* Subtle Down Arrow Hint at Bottom Centre */}
        <div
          ref={arrowRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center text-[#053B5A]/55 transition-opacity duration-200"
        >
          <svg
            className="w-5 h-5 je-scroll-hint-arrow"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </div>
  );
}
