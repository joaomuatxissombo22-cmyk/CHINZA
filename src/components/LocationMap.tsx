import React, { useCallback, useEffect, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Crosshair,
  ExternalLink,
  Layers,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { COMPANY_INFO } from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';

interface LatLngPoint {
  lat: number;
  lng: number;
}

interface InnerMapProps {
  mapType: 'roadmap' | 'hybrid';
  recenterSignal: number;
  onResolvedAddress?: (addr: string) => void;
}

const InnerOfficeMap: React.FC<InnerMapProps> = ({
  mapType,
  recenterSignal,
  onResolvedAddress,
}) => {
  const { lang, t } = useLanguage();
  const loadingStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [officePosition, setOfficePosition] = useState<LatLngPoint | null>(null);
  const [resolvedAddress, setResolvedAddress] = useState<string>(COMPANY_INFO.address.full);
  const [infoOpen, setInfoOpen] = useState(true);
  const [lookupError, setLookupError] = useState(false);

  // Trigger quota banner if API fails auth or quota
  useEffect(() => {
    if (loadingStatus === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [loadingStatus]);

  // Resolve real coordinates from Google Maps Platform (Places API New / Server Geocoding proxy)
  useEffect(() => {
    let active = true;

    async function resolveOfficeCoordinates() {
      // 1. Try server-side Geocoding proxy first (uses Geocoding REST API cleanly without CORS)
      try {
        const res = await fetch('/api/geocode-office');
        if (res.status === 429) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          quotaExceeded?: boolean;
          location?: LatLngPoint;
          formattedAddress?: string;
        };
        if (data.quotaExceeded) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (active && data.ok && data.location) {
          setOfficePosition(data.location);
          if (data.formattedAddress) {
            setResolvedAddress(data.formattedAddress);
            onResolvedAddress?.(data.formattedAddress);
          }
          return;
        }
      } catch {
        // Fall through to Places API (New) SDK
      }

      // 2. Fallback to official Places API (New) JS SDK wrapper
      if (!placesLib) return;
      try {
        const queries = ['Rua C, Benfica, Luanda, Angola', 'Benfica, Luanda, Angola'];
        for (const query of queries) {
          const { places } = await placesLib.Place.searchByText({
            textQuery: query,
            fields: ['location', 'formattedAddress', 'displayName'],
            region: 'AO',
            language: lang === 'en' ? 'en' : 'pt-PT',
            maxResultCount: 1,
          });
          const place = places?.[0];
          if (active && place?.location) {
            const loc = {
              lat: place.location.lat(),
              lng: place.location.lng(),
            };
            setOfficePosition(loc);
            if (place.formattedAddress) {
              setResolvedAddress(place.formattedAddress);
              onResolvedAddress?.(place.formattedAddress);
            }
            return;
          }
        }
        if (active) setLookupError(true);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (active) setLookupError(true);
      }
    }

    resolveOfficeCoordinates();
    return () => {
      active = false;
    };
  }, [placesLib, lang, onResolvedAddress]);

  // Sync map type and recenter action
  useEffect(() => {
    if (!map) return;
    map.setMapTypeId(mapType);
  }, [map, mapType]);

  useEffect(() => {
    if (!map || !officePosition || recenterSignal === 0) return;
    map.panTo(officePosition);
    map.setZoom(15);
    setInfoOpen(true);
  }, [map, officePosition, recenterSignal]);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE || lookupError) {
    return (
      <div className="h-[400px] sm:h-[460px] w-full bg-[#0B1728] text-white flex flex-col items-center justify-center p-8 text-center space-y-4">
        <MapPin className="w-10 h-10 text-[#C6A15B]" aria-hidden="true" />
        <div className="space-y-1.5 max-w-md">
          <h3 className="text-lg font-bold">{COMPANY_INFO.legalName}</h3>
          <p className="text-sm text-slate-300">{COMPANY_INFO.address.full}</p>
        </div>
        <a
          href={COMPANY_INFO.address.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          {t('Abrir no Google Maps', 'Open in Google Maps')}
        </a>
      </div>
    );
  }

  if (!officePosition) {
    return (
      <div className="h-[400px] sm:h-[460px] w-full bg-[#F3F5F7] flex flex-col items-center justify-center p-8 text-center space-y-3 border border-slate-200">
        <div className="w-8 h-8 border-2 border-[#C6A15B] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium text-[#0B1728]">
          {t('A localizar Rua C, Benfica, Luanda no mapa...', 'Locating Rua C, Benfica, Luanda on map...')}
        </p>
      </div>
    );
  }

  return (
    <div className="h-[400px] sm:h-[460px] w-full relative">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={officePosition}
        defaultZoom={15}
        gestureHandling="cooperative"
        mapTypeId={mapType}
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={officePosition}
          onClick={handleMarkerClick}
          title={COMPANY_INFO.legalName}
        >
          <Pin
            background="#0B1728"
            borderColor="#C6A15B"
            glyphColor="#C6A15B"
            scale={1.3}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={280}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 space-y-2 text-[#252B33]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#C6A15B]">
                  {COMPANY_INFO.brandName}
                </p>
                <p className="text-sm font-bold text-[#0B1728]">
                  {COMPANY_INFO.legalName}
                </p>
              </div>
              <p className="text-xs text-[#252B33]/85 leading-relaxed">
                {COMPANY_INFO.address.full}
                {resolvedAddress && resolvedAddress !== COMPANY_INFO.address.full ? (
                  <span className="block text-[11px] text-[#252B33]/65 mt-0.5">
                    {resolvedAddress}
                  </span>
                ) : null}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-slate-100 text-xs">
                <a
                  href={COMPANY_INFO.primaryPhone.href}
                  className="inline-flex items-center gap-1 font-semibold text-[#0B1728] hover:text-[#C6A15B]"
                >
                  <Phone className="w-3 h-3 text-[#C6A15B]" aria-hidden="true" />
                  {COMPANY_INFO.primaryPhone.display}
                </a>
                <a
                  href={COMPANY_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#0B1728] hover:text-[#C6A15B]"
                >
                  {t('Rotas', 'Directions')}
                  <ExternalLink className="w-3 h-3 text-[#C6A15B]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export const LocationMap: React.FC = () => {
  const { lang, t } = useLanguage();
  const [apiKey, setApiKey] = useState<string>(
    () => (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || ''
  );
  const [keyChecked, setKeyChecked] = useState<boolean>(
    () => Boolean(import.meta.env.VITE_GOOGLE_MAPS_API_KEY)
  );
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [recenterSignal, setRecenterSignal] = useState(0);
  const [resolvedAddress, setResolvedAddress] = useState<string>(COMPANY_INFO.address.full);

  useEffect(() => {
    if (apiKey) {
      setKeyChecked(true);
      return;
    }
    let active = true;
    fetch('/api/maps-config')
      .then((res) => res.json())
      .then((data: { ok?: boolean; apiKey?: string }) => {
        if (active) {
          if (data?.apiKey) {
            setApiKey(data.apiKey);
          }
          setKeyChecked(true);
        }
      })
      .catch(() => {
        if (active) setKeyChecked(true);
      });
    return () => {
      active = false;
    };
  }, [apiKey]);

  return (
    <div className="bg-white border border-slate-200 overflow-hidden shadow-xs">
      {/* Interactive Map Control Header */}
      <div className="bg-[#0B1728] text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#C6A15B]">
              {t('Sede Operacional · Luanda, Angola', 'Headquarters · Luanda, Angola')}
            </p>
            <p className="text-sm font-bold text-white">{COMPANY_INFO.address.full}</p>
            {resolvedAddress && resolvedAddress !== COMPANY_INFO.address.full && (
              <p className="text-xs text-slate-300 mt-0.5">{resolvedAddress}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMapType((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'))}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-white/20 text-slate-100 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#C6A15B]" aria-hidden="true" />
            {mapType === 'roadmap'
              ? t('Vista Satélite', 'Satellite View')
              : t('Vista Mapa', 'Map View')}
          </button>

          <button
            type="button"
            onClick={() => setRecenterSignal((c) => c + 1)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-white/20 text-slate-100 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5 text-[#C6A15B]" aria-hidden="true" />
            {t('Centrar Sede', 'Recenter')}
          </button>

          <a
            href={COMPANY_INFO.address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
            {t('Obter Direcções', 'Get Directions')}
          </a>
        </div>
      </div>

      {/* Map Viewport */}
      {!keyChecked ? (
        <div className="h-[400px] sm:h-[460px] w-full bg-[#F3F5F7] flex items-center justify-center text-sm text-[#0B1728]">
          {t('A inicializar mapa...', 'Initializing map...')}
        </div>
      ) : apiKey ? (
        <APIProvider
          apiKey={apiKey}
          libraries={['marker', 'places']}
          language={lang === 'en' ? 'en' : 'pt-PT'}
          region="AO"
        >
          <InnerOfficeMap
            mapType={mapType}
            recenterSignal={recenterSignal}
            onResolvedAddress={setResolvedAddress}
          />
        </APIProvider>
      ) : (
        <div className="h-[360px] w-full bg-[#F3F5F7] flex flex-col items-center justify-center p-8 text-center space-y-4">
          <MapPin className="w-9 h-9 text-[#C6A15B]" aria-hidden="true" />
          <div className="space-y-1 max-w-md">
            <h3 className="text-base font-bold text-[#0B1728]">{COMPANY_INFO.legalName}</h3>
            <p className="text-sm text-[#252B33]/80">{COMPANY_INFO.address.full}</p>
          </div>
          <a
            href={COMPANY_INFO.address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#0B1728] text-white hover:bg-[#172B45] transition-colors"
          >
            <Navigation className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
            {t('Abrir Localização no Google Maps', 'Open Location in Google Maps')}
          </a>
        </div>
      )}
    </div>
  );
};
