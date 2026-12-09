import { useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? '';
const CAMPUS_QUERY = 'Caminho de Palma de Cima, 1649-023 Lisboa, Portugal';
const EXTERNAL_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Caminho+de+Palma+de+Cima%2C+1649-023+Lisboa';

type ResolvedLocation = {
  lat: number;
  lng: number;
  title: string;
  address: string;
};

function isQuotaError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const record = err as Record<string, unknown>;
  const status = String(record.status ?? record.code ?? '');
  const msg = String(record.message ?? '');
  return (
    status === '429' ||
    status === 'RESOURCE_EXHAUSTED' ||
    status === 'OVER_QUERY_LIMIT' ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429')
  );
}

function MapFallback({ isPt }: { isPt: boolean }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center px-6 bg-[#F2F6F8]">
      <div className="w-11 h-11 rounded-full bg-[#053B5A]/10 text-[#053B5A] flex items-center justify-center mb-3">
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      </div>
      <p
        className="text-sm font-bold text-[#053B5A]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Católica Lisbon School of Business &amp; Economics
      </p>
      <p className="mt-1 text-xs text-slate-600">
        Caminho de Palma de Cima, 1649-023 Lisboa
      </p>
      <a
        href={EXTERNAL_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#053B5A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D9488] transition-colors"
      >
        <span>{isPt ? 'Abrir no Google Maps' : 'Open in Google Maps'}</span>
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      </a>
    </div>
  );
}

function CampusMapCanvas({ isPt }: { isPt: boolean }) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [failed, setFailed] = useState(false);
  const [infoOpen, setInfoOpen] = useState(true);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  const hasPlacesLib = Boolean(placesLib);
  const langCode = isPt ? 'pt-PT' : 'en';

  useEffect(() => {
    if (!hasPlacesLib || !placesLib) return;

    const requestKey = `${CAMPUS_QUERY}|${langCode}`;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;

    const runLookup = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: CAMPUS_QUERY,
          fields: ['displayName', 'formattedAddress', 'location'],
          language: langCode,
          region: 'pt',
          maxResultCount: 1,
        });

        lastFetchedKeyRef.current = requestKey;
        const match = places?.[0];
        const loc = match?.location;

        if (!cancelled && loc) {
          setResolved({
            lat: loc.lat(),
            lng: loc.lng(),
            title: match.displayName || 'Católica Lisbon School of Business & Economics',
            address: match.formattedAddress || 'Caminho de Palma de Cima, 1649-023 Lisboa',
          });
          setFailed(false);
        } else if (!cancelled) {
          setFailed(true);
        }
      } catch (err: unknown) {
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          setFailed(true);
        }
      } finally {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      }
    };

    if (!inFlightRef.current || inFlightRef.current.key !== requestKey) {
      inFlightRef.current = { key: requestKey, promise: runLookup() };
    } else {
      void inFlightRef.current.promise;
    }

    return () => {
      cancelled = true;
    };
  }, [hasPlacesLib, placesLib, langCode]);

  if (
    failed ||
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return <MapFallback isPt={isPt} />;
  }

  if (!resolved) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#F2F6F8] text-xs font-medium text-slate-500">
        {isPt ? 'A carregar mapa...' : 'Loading map...'}
      </div>
    );
  }

  const center = { lat: resolved.lat, lng: resolved.lng };

  return (
    <GoogleMap
      defaultCenter={center}
      defaultZoom={16}
      mapId="DEMO_MAP_ID"
      gestureHandling="cooperative"
      streetViewControl={false}
      mapTypeControl={false}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={center}
        title={resolved.title}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#053B5A" borderColor="#032940" glyphColor="#2DD4BF" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="text-left text-[#053B5A] pr-1">
            <p className="text-xs font-bold leading-snug">{resolved.title}</p>
            <p className="mt-0.5 text-[11px] text-slate-600 leading-snug">
              {resolved.address}
            </p>
            <a
              href={EXTERNAL_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D9488] hover:underline"
            >
              <span>{isPt ? 'Direções' : 'Directions'}</span>
              <svg
                className="w-3 h-3 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function LocationMapCard({ isPt }: { isPt: boolean }) {
  return (
    <div className="rounded-2xl bg-white overflow-hidden shadow-[0_18px_48px_-14px_rgba(5,59,90,0.14)]">
      <div className="px-6 py-4 flex items-center justify-between gap-3 border-b border-slate-100">
        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#0D9488]">
            {isPt ? 'Localização' : 'Location'}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-[#053B5A] truncate">
            Caminho de Palma de Cima, 1649-023 Lisboa
          </p>
        </div>

        <a
          href={EXTERNAL_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isPt ? 'Abrir no Google Maps' : 'Open in Google Maps'}
          className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#053B5A] hover:text-[#0D9488] transition-colors whitespace-nowrap"
        >
          <span>{isPt ? 'Abrir' : 'Open Map'}</span>
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>

      <div className="w-full h-[260px] sm:h-[290px] bg-[#F2F6F8]">
        {MAPS_API_KEY ? (
          <APIProvider
            apiKey={MAPS_API_KEY}
            language={isPt ? 'pt-PT' : 'en'}
            region="PT"
          >
            <CampusMapCanvas isPt={isPt} />
          </APIProvider>
        ) : (
          <MapFallback isPt={isPt} />
        )}
      </div>
    </div>
  );
}
