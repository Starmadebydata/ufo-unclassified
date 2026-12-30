import { useEffect, useId, useMemo, useState } from 'react';
import {
  degreesToRadians,
  ecfToLookAngles,
  eciToEcf,
  gstime,
  propagate,
  radiansToDegrees,
  twoline2satrec,
} from 'satellite.js';
import type { MapLocation } from '../data/toolData';
import {
  azToCompass,
  evaluateSkyObservation,
  parseUtcDate,
  PRESET_CITIES,
  type CompassSector,
  type DurationBand,
  type ElevationBand,
  type LiveSatellitePass,
  type SkyObservationInput,
  type SoundReport,
  type VisualPattern,
} from '../data/skyCheckEngine';

interface Props {
  archiveLocations: MapLocation[];
}

const COMPASS_OPTIONS: { value: CompassSector; label: string }[] = [
  { value: 'N', label: 'N (0°)' },
  { value: 'NE', label: 'NE (45°)' },
  { value: 'E', label: 'E (90°)' },
  { value: 'SE', label: 'SE (135°)' },
  { value: 'S', label: 'S (180°)' },
  { value: 'SW', label: 'SW (225°)' },
  { value: 'W', label: 'W (270°)' },
  { value: 'NW', label: 'NW (315°)' },
  { value: 'ZENITH', label: 'Overhead (60°–90°)' },
];

const ELEVATION_OPTIONS: { value: ElevationBand; label: string; hint: string }[] = [
  { value: 'low', label: 'Low (<20°)', hint: 'Near tree/roof line or horizon' },
  { value: 'mid', label: 'Mid-sky (20°–60°)', hint: 'Halfway up the sky dome' },
  { value: 'high', label: 'High (>60°)', hint: 'Nearly straight overhead' },
];

const PATTERN_OPTIONS: { value: VisualPattern; label: string }[] = [
  { value: 'train', label: 'Line / train of evenly spaced lights ("string of pearls")' },
  { value: 'horizon-flare', label: 'Bright light / orb flaring near horizon then fading (or repeating)' },
  { value: 'steady-point', label: 'Single steady, non-blinking star-like light moving smoothly' },
  { value: 'blinking-strobe', label: 'Flashing / blinking red, green, or white strobe lights' },
  { value: 'stationary-beacon', label: 'Stationary or ultra-slow bright star/orb (15+ min)' },
  { value: 'fireball-streak', label: 'Fast luminous streak / green-orange fireball / fragmenting trail' },
  { value: 'structured-craft', label: 'Distinct geometric silhouette (triangle, disc, cylinder)' },
  { value: 'erratic-maneuver', label: 'Instant acceleration, abrupt right-angle turn, or rapid hover-to-sprint' },
];

const DURATION_OPTIONS: { value: DurationBand; label: string }[] = [
  { value: 'under-5s', label: 'Under 5 sec' },
  { value: '10-90s', label: '10–90 sec' },
  { value: '2-10m', label: '2–10 min' },
  { value: 'over-15m', label: '15+ min' },
];

const SOUND_OPTIONS: { value: SoundReport; label: string }[] = [
  { value: 'silent', label: 'Completely silent' },
  { value: 'aircraft-hum', label: 'Jet / prop / rotor hum' },
  { value: 'sonic-boom', label: 'Boom / rumble' },
];

function defaultEveningInput(): SkyObservationInput {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  // Match the default Washington, D.C. preset timezone (UTC-05:00) so visitors
  // in any timezone start on an authentic evening twilight scenario.
  return {
    localDate: `${yyyy}-${mm}-${dd}`,
    localTime: '21:15',
    utcOffsetMinutes: -300,
    lat: 38.9072,
    lng: -77.0369,
    locationLabel: 'Washington, D.C., USA',
    compass: 'W',
    elevation: 'low',
    pattern: 'horizon-flare',
    duration: '2-10m',
    sound: 'silent',
  };
}

function polarToSvg(azDeg: number, altDeg: number, cx = 150, cy = 150, maxR = 122): { x: number; y: number } {
  const clampedAlt = Math.max(0, Math.min(90, altDeg));
  const r = maxR * (1 - clampedAlt / 90);
  const rad = ((azDeg - 90) * Math.PI) / 180;
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(1)),
    y: Number((cy + r * Math.sin(rad)).toFixed(1)),
  };
}

function verdictStyle(verdict: string): { bg: string; border: string; text: string } {
  if (verdict === 'High Plausibility') {
    return { bg: '#78a69d22', border: '#78a69d88', text: '#9fc4b8' };
  }
  if (verdict === 'Requires Sensor Correlation') {
    return { bg: '#c56a5622', border: '#c56a5688', text: '#e2a08e' };
  }
  if (verdict === 'Moderate Plausibility') {
    return { bg: '#d0ae6d22', border: '#d0ae6d88', text: '#ddc28f' };
  }
  return { bg: '#20282099', border: '#66736a66', text: '#a7b0a6' };
}

export default function SkyCheckTool({ archiveLocations }: Props) {
  const formHeadingId = useId();
  const [input, setInput] = useState<SkyObservationInput>(defaultEveningInput);
  const [latText, setLatText] = useState('38.9072');
  const [lngText, setLngText] = useState('-77.0369');
  const [coordError, setCoordError] = useState('');
  const [geoStatus, setGeoStatus] = useState('');
  const [shareStatus, setShareStatus] = useState('');

  const [satPasses, setSatPasses] = useState<LiveSatellitePass[] | null>(null);
  const [satLoading, setSatLoading] = useState(false);
  const [satNotice, setSatNotice] = useState('');

  // Hydrate from URL query string on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const now = new Date();
    const browserOffset = -now.getTimezoneOffset();

    const qLat = Number(params.get('lat'));
    const qLng = Number(params.get('lng'));
    const hasCoords = params.has('lat') && params.has('lng') && !Number.isNaN(qLat) && !Number.isNaN(qLng);

    setInput(prev => {
      const next: SkyObservationInput = {
        ...prev,
        utcOffsetMinutes: params.has('tz') ? Number(params.get('tz')) || browserOffset : prev.utcOffsetMinutes,
        localDate: params.get('date') || prev.localDate,
        localTime: params.get('time') || prev.localTime,
        lat: hasCoords ? Math.max(-90, Math.min(90, qLat)) : prev.lat,
        lng: hasCoords ? Math.max(-180, Math.min(180, qLng)) : prev.lng,
        locationLabel: params.get('loc') || (hasCoords ? `${qLat.toFixed(3)}°, ${qLng.toFixed(3)}°` : prev.locationLabel),
        compass: (params.get('dir') as CompassSector) || prev.compass,
        elevation: (params.get('el') as ElevationBand) || prev.elevation,
        pattern: (params.get('pat') as VisualPattern) || prev.pattern,
        duration: (params.get('dur') as DurationBand) || prev.duration,
        sound: (params.get('snd') as SoundReport) || prev.sound,
      };
      setLatText(String(next.lat));
      setLngText(String(next.lng));
      return next;
    });
  }, []);

  const result = useMemo(
    () => evaluateSkyObservation(input, archiveLocations),
    [input, archiveLocations]
  );

  const selectPresetCity = (idxStr: string) => {
    const idx = Number(idxStr);
    if (Number.isNaN(idx) || !PRESET_CITIES[idx]) return;
    const city = PRESET_CITIES[idx];
    setLatText(String(city.lat));
    setLngText(String(city.lng));
    setCoordError('');
    setSatPasses(null);
    setInput(prev => ({
      ...prev,
      lat: city.lat,
      lng: city.lng,
      utcOffsetMinutes: city.offsetMin,
      locationLabel: city.label,
    }));
  };

  const applyTimePreset = (mode: 'now' | 'last-night' | 'predawn') => {
    const now = new Date();
    if (mode === 'now') {
      // Shift current UTC clock into the selected location's UTC offset
      const locTime = new Date(now.getTime() + input.utcOffsetMinutes * 60_000);
      const yyyy = locTime.getUTCFullYear();
      const mm = String(locTime.getUTCMonth() + 1).padStart(2, '0');
      const dd = String(locTime.getUTCDate()).padStart(2, '0');
      const hh = String(locTime.getUTCHours()).padStart(2, '0');
      const mi = String(locTime.getUTCMinutes()).padStart(2, '0');
      setInput(prev => ({ ...prev, localDate: `${yyyy}-${mm}-${dd}`, localTime: `${hh}:${mi}` }));
    } else if (mode === 'last-night') {
      const locPrev = new Date(now.getTime() + input.utcOffsetMinutes * 60_000 - 86_400_000);
      const yyyy = locPrev.getUTCFullYear();
      const mm = String(locPrev.getUTCMonth() + 1).padStart(2, '0');
      const dd = String(locPrev.getUTCDate()).padStart(2, '0');
      setInput(prev => ({ ...prev, localDate: `${yyyy}-${mm}-${dd}`, localTime: '21:30' }));
    } else {
      const locNow = new Date(now.getTime() + input.utcOffsetMinutes * 60_000);
      const yyyy = locNow.getUTCFullYear();
      const mm = String(locNow.getUTCMonth() + 1).padStart(2, '0');
      const dd = String(locNow.getUTCDate()).padStart(2, '0');
      setInput(prev => ({ ...prev, localDate: `${yyyy}-${mm}-${dd}`, localTime: '05:15' }));
    }
    setSatPasses(null);
  };

  const commitCoordsOnBlur = () => {
    const parsedLat = Number(latText);
    const parsedLng = Number(lngText);
    if (Number.isNaN(parsedLat) || parsedLat < -90 || parsedLat > 90) {
      setCoordError('Enter a latitude between -90 and 90 degrees.');
      return;
    }
    if (Number.isNaN(parsedLng) || parsedLng < -180 || parsedLng > 180) {
      setCoordError('Enter a longitude between -180 and 180 degrees.');
      return;
    }
    setCoordError('');
    setSatPasses(null);
    setInput(prev => ({
      ...prev,
      lat: Number(parsedLat.toFixed(4)),
      lng: Number(parsedLng.toFixed(4)),
      locationLabel: `${parsedLat.toFixed(3)}°, ${parsedLng.toFixed(3)}°`,
    }));
  };

  const handleUseBrowserLocation = () => {
    if (!('geolocation' in navigator)) {
      setGeoStatus('Geolocation is unavailable in this browser.');
      return;
    }
    setGeoStatus('Requesting local coordinates…');
    navigator.geolocation.getCurrentPosition(
      pos => {
        const lat = Number(pos.coords.latitude.toFixed(4));
        const lng = Number(pos.coords.longitude.toFixed(4));
        const offset = -new Date().getTimezoneOffset();
        setLatText(String(lat));
        setLngText(String(lng));
        setCoordError('');
        setSatPasses(null);
        setGeoStatus(`Set to ${lat}°, ${lng}°`);
        setInput(prev => ({
          ...prev,
          lat,
          lng,
          utcOffsetMinutes: offset,
          locationLabel: `Observer (${lat.toFixed(2)}°, ${lng.toFixed(2)}°)`,
        }));
      },
      () => {
        setGeoStatus('Location permission declined — choose a preset city or type coordinates.');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const copyShareUrl = async () => {
    const url = new URL(window.location.href);
    url.search = '';
    url.searchParams.set('date', input.localDate);
    url.searchParams.set('time', input.localTime);
    url.searchParams.set('tz', String(input.utcOffsetMinutes));
    url.searchParams.set('lat', String(input.lat));
    url.searchParams.set('lng', String(input.lng));
    url.searchParams.set('loc', input.locationLabel);
    url.searchParams.set('dir', input.compass);
    url.searchParams.set('el', input.elevation);
    url.searchParams.set('pat', input.pattern);
    url.searchParams.set('dur', input.duration);
    url.searchParams.set('snd', input.sound);
    history.replaceState(null, '', `${url.pathname}${url.search}`);
    try {
      await navigator.clipboard.writeText(url.toString());
      setShareStatus('Triage permalink copied to clipboard.');
    } catch {
      setShareStatus('URL updated in address bar.');
    }
    setTimeout(() => setShareStatus(''), 3500);
  };

  const scanLiveNoradCatalog = async () => {
    const obsUtc = parseUtcDate(input.localDate, input.localTime, input.utcOffsetMinutes);
    const daysDiff = Math.abs(Date.now() - obsUtc.getTime()) / 86_400_000;
    if (daysDiff > 14) {
      setSatPasses([]);
      setSatNotice(
        'Live CelesTrak orbital elements (TLEs) are accurate within ±14 days of today because atmospheric drag alters LEO orbits over time. For older historical dates, use the Heavens-Above link below.'
      );
      return;
    }

    setSatLoading(true);
    setSatNotice('Fetching current NORAD GP elements from CelesTrak (Space Stations & Brightest Satellites) and propagating SGP4…');
    try {
      const endpoints: { url: string; group: LiveSatellitePass['group'] }[] = [
        { url: 'https://celestrak.org/NORAD/elements/gp.php?GROUP=stations&FORMAT=tle', group: 'Space Station' },
        { url: 'https://celestrak.org/NORAD/elements/gp.php?GROUP=visual&FORMAT=tle', group: 'Bright LEO' },
      ];

      const responses = await Promise.allSettled(
        endpoints.map(async ep => {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 9000);
          try {
            const res = await fetch(ep.url, { signal: ctrl.signal });
            if (!res.ok) return { group: ep.group, text: '' };
            return { group: ep.group, text: await res.text() };
          } finally {
            clearTimeout(timer);
          }
        })
      );

      const gdObserver = {
        longitude: degreesToRadians(input.lng),
        latitude: degreesToRadians(input.lat),
        height: 0.1,
      };

      const seenNorad = new Set<string>();
      const passes: LiveSatellitePass[] = [];

      for (const item of responses) {
        if (item.status !== 'fulfilled' || !item.value.text) continue;
        const lines = item.value.text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        for (let i = 0; i + 2 < lines.length; i += 3) {
          const name = lines[i];
          const l1 = lines[i + 1];
          const l2 = lines[i + 2];
          if (!l1.startsWith('1 ') || !l2.startsWith('2 ')) {
            i -= 2;
            continue;
          }
          const satrec = twoline2satrec(l1, l2);
          if (!satrec || seenNorad.has(satrec.satnum)) continue;
          seenNorad.add(satrec.satnum);

          // Sample +-10 minutes around observation UTC in 30-second steps
          let bestAlt = -90;
          let bestAz = 0;
          let bestRange = 0;
          let bestDate = obsUtc;

          for (let offsetSec = -600; offsetSec <= 600; offsetSec += 30) {
            const sampleDate = new Date(obsUtc.getTime() + offsetSec * 1000);
            const pv = propagate(satrec, sampleDate);
            if (!pv || !pv.position || typeof pv.position === 'boolean') continue;
            const gmstVal = gstime(sampleDate);
            const ecf = eciToEcf(pv.position, gmstVal);
            const look = ecfToLookAngles(gdObserver, ecf);
            const altDeg = radiansToDegrees(look.elevation);
            if (altDeg > bestAlt) {
              bestAlt = altDeg;
              bestAz = radiansToDegrees(look.azimuth);
              bestRange = look.rangeSat;
              bestDate = sampleDate;
            }
          }

          if (bestAlt >= 10) {
            const compassAtPeak = azToCompass(bestAz);
            const inSector =
              input.compass === 'ZENITH'
                ? bestAlt >= 50
                : compassAtPeak === input.compass || Math.abs(((bestAz - ({ N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 }[input.compass] ?? 0) + 540) % 360) - 180) <= 50;

            passes.push({
              name,
              noradId: satrec.satnum,
              group: name.toUpperCase().includes('STARLINK') ? 'Starlink' : item.value.group,
              peakUtc: bestDate.toISOString().slice(11, 19) + 'Z',
              maxAltDeg: Number(bestAlt.toFixed(1)),
              azAtPeakDeg: Number(bestAz.toFixed(1)),
              compassAtPeak,
              rangeKm: Math.round(bestRange),
              sunlit: result.solar.leo550Sunlit || result.solar.sunAltDeg > -3,
              inSector,
            });
          }
        }
      }

      passes.sort((a, b) => Number(b.inSector) - Number(a.inSector) || b.maxAltDeg - a.maxAltDeg);
      setSatPasses(passes.slice(0, 12));
      setSatNotice(
        passes.length > 0
          ? `Propagated ${seenNorad.size} bright NORAD objects within ±10 minutes of ${result.solar.utcIso}: ${passes.length} rose above 10° elevation.`
          : `Propagated ${seenNorad.size} bright space stations & visual satellites within ±10 minutes: none exceeded 10° elevation.`
      );
    } catch {
      setSatPasses([]);
      setSatNotice('Live CelesTrak fetch timed out or was blocked by network settings. Use the pre-filled Heavens-Above & FindStarlink deep links below.');
    } finally {
      setSatLoading(false);
    }
  };

  // Compute sun marker on horizon ring for polar sky dome
  const sunRingPt = polarToSvg(result.solar.sunAzDeg, Math.max(0, result.solar.sunAltDeg));

  return (
    <div className="space-y-8">
      <form
        aria-labelledby={formHeadingId}
        onSubmit={e => {
          e.preventDefault();
          commitCoordsOnBlur();
        }}
        className="glass-panel p-5 md:p-7"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 border-b border-space-700/70 pb-4">
          <div>
            <h2 id={formHeadingId} className="font-display text-xl text-white">
              1. Enter Your Sky Observation Parameters
            </h2>
            <p className="text-xs text-space-300 mt-1">
              All solar shadow geometry, planetary ephemerides, and archive distances compute locally in your browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyTimePreset('now')}
              className="px-3 py-2 text-xs rounded border border-space-600 bg-space-900 text-space-200 hover:border-cyan-bright hover:text-white"
            >
              Just now
            </button>
            <button
              type="button"
              onClick={() => applyTimePreset('last-night')}
              className="px-3 py-2 text-xs rounded border border-space-600 bg-space-900 text-space-200 hover:border-cyan-bright hover:text-white"
            >
              Last night 21:30
            </button>
            <button
              type="button"
              onClick={() => applyTimePreset('predawn')}
              className="px-3 py-2 text-xs rounded border border-space-600 bg-space-900 text-space-200 hover:border-cyan-bright hover:text-white"
            >
              Pre-dawn 05:15
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <label htmlFor="sky-date" className="block text-xs font-semibold text-space-100 mb-1.5">
              Local Observation Date
            </label>
            <input
              id="sky-date"
              name="date"
              type="date"
              value={input.localDate}
              onChange={e => {
                setSatPasses(null);
                setInput(prev => ({ ...prev, localDate: e.target.value }));
              }}
              className="archive-control w-full rounded border border-space-600 bg-space-950 px-3 py-2.5 text-white min-h-[46px]"
              required
            />
          </div>

          <div>
            <label htmlFor="sky-time" className="block text-xs font-semibold text-space-100 mb-1.5">
              Local Time (24-hour)
            </label>
            <input
              id="sky-time"
              name="time"
              type="time"
              value={input.localTime}
              onChange={e => {
                setSatPasses(null);
                setInput(prev => ({ ...prev, localTime: e.target.value }));
              }}
              className="archive-control w-full rounded border border-space-600 bg-space-950 px-3 py-2.5 text-white min-h-[46px]"
              required
            />
          </div>

          <div>
            <label htmlFor="sky-tz" className="block text-xs font-semibold text-space-100 mb-1.5">
              UTC Offset
            </label>
            <select
              id="sky-tz"
              name="tz"
              value={input.utcOffsetMinutes}
              onChange={e => {
                setSatPasses(null);
                setInput(prev => ({ ...prev, utcOffsetMinutes: Number(e.target.value) }));
              }}
              className="archive-control w-full rounded border border-space-600 bg-space-950 px-3 py-2.5 text-white min-h-[46px]"
            >
              <option value={-600}>UTC−10:00 (Hawaii)</option>
              <option value={-540}>UTC−09:00 (Alaska)</option>
              <option value={-480}>UTC−08:00 (US Pacific PST)</option>
              <option value={-420}>UTC−07:00 (US Mountain / PDT)</option>
              <option value={-360}>UTC−06:00 (US Central / MDT)</option>
              <option value={-300}>UTC−05:00 (US Eastern EST / CDT)</option>
              <option value={-240}>UTC−04:00 (US EDT / Atlantic)</option>
              <option value={-180}>UTC−03:00 (Brazil / Argentina)</option>
              <option value={0}>UTC±00:00 (UK GMT / UTC)</option>
              <option value={60}>UTC+01:00 (Central Europe CET / BST)</option>
              <option value={120}>UTC+02:00 (Eastern Europe / CEST)</option>
              <option value={480}>UTC+08:00 (Singapore / China / AWST)</option>
              <option value={540}>UTC+09:00 (Japan / Korea)</option>
              <option value={600}>UTC+10:00 (Australia East AEST)</option>
              <option value={660}>UTC+11:00 (Australia AEDT)</option>
            </select>
          </div>

          <div>
            <label htmlFor="sky-city" className="block text-xs font-semibold text-space-100 mb-1.5">
              Quick City / Region Preset
            </label>
            <select
              id="sky-city"
              name="cityPreset"
              defaultValue="0"
              onChange={e => selectPresetCity(e.target.value)}
              className="archive-control w-full rounded border border-space-600 bg-space-950 px-3 py-2.5 text-white min-h-[46px]"
            >
              {PRESET_CITIES.map((c, idx) => (
                <option key={c.label} value={idx}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          <div>
            <label htmlFor="sky-lat" className="block text-xs font-semibold text-space-100 mb-1.5">
              Latitude (−90 to 90)
            </label>
            <input
              id="sky-lat"
              name="lat"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              spellCheck={false}
              value={latText}
              onChange={e => {
                setLatText(e.target.value);
                if (coordError) setCoordError('');
              }}
              onBlur={commitCoordsOnBlur}
              aria-invalid={coordError.includes('latitude') ? 'true' : undefined}
              aria-describedby="sky-coord-feedback"
              className="archive-control w-full rounded border border-space-600 bg-space-950 px-3 py-2.5 text-white min-h-[46px] font-mono"
            />
          </div>

          <div>
            <label htmlFor="sky-lng" className="block text-xs font-semibold text-space-100 mb-1.5">
              Longitude (−180 to 180)
            </label>
            <input
              id="sky-lng"
              name="lng"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              spellCheck={false}
              value={lngText}
              onChange={e => {
                setLngText(e.target.value);
                if (coordError) setCoordError('');
              }}
              onBlur={commitCoordsOnBlur}
              aria-invalid={coordError.includes('longitude') ? 'true' : undefined}
              aria-describedby="sky-coord-feedback"
              className="archive-control w-full rounded border border-space-600 bg-space-950 px-3 py-2.5 text-white min-h-[46px] font-mono"
            />
          </div>

          <div className="flex flex-col justify-end">
            <button
              type="button"
              onClick={handleUseBrowserLocation}
              className="w-full min-h-[46px] px-4 py-2.5 rounded border border-cyan-glow/50 bg-cyan-glow/10 text-cyan-bright hover:bg-cyan-glow/20 hover:text-white text-xs font-semibold"
            >
              Use My Browser Coordinates
            </button>
          </div>
        </div>
        <div id="sky-coord-feedback" role="status" aria-live="polite" className="mt-1.5 text-xs">
          {coordError ? (
            <span className="text-red-stamp font-semibold">{coordError}</span>
          ) : geoStatus ? (
            <span className="text-cyan-bright">{geoStatus}</span>
          ) : null}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          <div>
            <label htmlFor="sky-compass" className="block text-xs font-semibold text-space-100 mb-1.5">
              Looking Direction (Compass Azimuth)
            </label>
            <select
              id="sky-compass"
              name="compass"
              value={input.compass}
              onChange={e => setInput(prev => ({ ...prev, compass: e.target.value as CompassSector }))}
              className="archive-control w-full rounded border border-space-600 bg-space-950 px-3 py-2.5 text-white min-h-[46px]"
            >
              {COMPASS_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sky-pattern" className="block text-xs font-semibold text-space-100 mb-1.5">
              Primary Visual &amp; Motion Signature
            </label>
            <select
              id="sky-pattern"
              name="pattern"
              value={input.pattern}
              onChange={e => setInput(prev => ({ ...prev, pattern: e.target.value as VisualPattern }))}
              className="archive-control w-full rounded border border-space-600 bg-space-950 px-3 py-2.5 text-white min-h-[46px]"
            >
              {PATTERN_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
          <fieldset className="border border-space-700/70 rounded p-3.5">
            <legend className="px-1.5 text-xs font-semibold text-space-100">Elevation Above Horizon</legend>
            <div className="space-y-2 mt-1">
              {ELEVATION_OPTIONS.map(opt => (
                <div key={opt.value} className="flex items-start gap-2.5">
                  <input
                    type="radio"
                    id={`el-${opt.value}`}
                    name="elevation"
                    value={opt.value}
                    checked={input.elevation === opt.value}
                    onChange={() => setInput(prev => ({ ...prev, elevation: opt.value }))}
                    className="mt-1"
                  />
                  <label htmlFor={`el-${opt.value}`} className="text-xs text-space-100 leading-snug">
                    <strong className="text-white">{opt.label}</strong> — <span className="text-space-300">{opt.hint}</span>
                  </label>
                </div>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-space-700/70 rounded p-3.5">
            <legend className="px-1.5 text-xs font-semibold text-space-100">Observation Duration</legend>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {DURATION_OPTIONS.map(opt => (
                <div key={opt.value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    id={`dur-${opt.value}`}
                    name="duration"
                    value={opt.value}
                    checked={input.duration === opt.value}
                    onChange={() => setInput(prev => ({ ...prev, duration: opt.value }))}
                  />
                  <label htmlFor={`dur-${opt.value}`} className="text-xs text-space-100">
                    {opt.label}
                  </label>
                </div>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-space-700/70 rounded p-3.5">
            <legend className="px-1.5 text-xs font-semibold text-space-100">Audible Sound</legend>
            <div className="space-y-2 mt-1">
              {SOUND_OPTIONS.map(opt => (
                <div key={opt.value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    id={`snd-${opt.value}`}
                    name="sound"
                    value={opt.value}
                    checked={input.sound === opt.value}
                    onChange={() => setInput(prev => ({ ...prev, sound: opt.value }))}
                  />
                  <label htmlFor={`snd-${opt.value}`} className="text-xs text-space-100">
                    {opt.label}
                  </label>
                </div>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="mt-6 pt-4 border-t border-space-700/70 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono text-space-300">
            Computed UTC Timestamp: <strong className="text-amber-bright">{result.solar.utcIso}</strong> ·{' '}
            <span>{input.locationLabel}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span role="status" aria-live="polite" className="text-xs text-cyan-bright">
              {shareStatus}
            </span>
            <button
              type="button"
              onClick={copyShareUrl}
              className="px-4 py-2 text-xs font-semibold rounded border border-space-600 bg-space-900 text-white hover:border-cyan-bright"
            >
              Copy Shareable Triage Link
            </button>
          </div>
        </div>
      </form>

      {/* Physics Telemetry Strip + Local Sky Dome */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] gap-6">
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="doc-card p-4">
              <div className="text-xs text-space-400">Sun Altitude</div>
              <div className="text-xl font-bold font-mono text-amber-bright mt-1">
                {result.solar.sunAltDeg > 0 ? `+${result.solar.sunAltDeg}°` : `${result.solar.sunAltDeg}°`}
              </div>
              <div className="text-xs text-space-300 mt-1">
                {result.solar.twilightPhase} ({result.solar.sunCompass})
              </div>
            </div>

            <div className="doc-card p-4">
              <div className="text-xs text-space-400">Earth Umbra Overhead</div>
              <div className="text-xl font-bold font-mono text-white mt-1">
                {result.solar.sunAltDeg >= 0 ? 'Daylight' : `${result.solar.zenithShadowHeightKm.toLocaleString()} km`}
              </div>
              <div className="text-xs text-space-300 mt-1">
                Shadow ceiling at zenith
              </div>
            </div>

            <div className="doc-card p-4">
              <div className="text-xs text-space-400">350 km Starlink Train</div>
              <div className={`text-lg font-bold mt-1 ${result.solar.starlinkTrain350Sunlit ? 'text-cyan-bright' : 'text-space-400'}`}>
                {result.solar.starlinkTrain350Sunlit ? 'Sunlit & Visible' : result.solar.sunAltDeg > -3 ? 'Sky Too Bright' : 'In Earth Shadow'}
              </div>
              <div className="text-xs text-space-300 mt-1">
                Deployment orbit lighting
              </div>
            </div>

            <div className="doc-card p-4">
              <div className="text-xs text-space-400">550 km LEO / Flare Zone</div>
              <div className={`text-lg font-bold mt-1 ${result.solar.inHorizonFlareWindow ? 'text-amber-bright' : result.solar.leo550Sunlit ? 'text-cyan-bright' : 'text-space-400'}`}>
                {result.solar.inHorizonFlareWindow ? 'Active Flare Window' : result.solar.leo550Sunlit ? 'Sunlit Orbit' : result.solar.sunAltDeg > -3 ? 'Daylight Glare' : 'In Earth Shadow'}
              </div>
              <div className="text-xs text-space-300 mt-1">
                ISS &amp; operational Starlink
              </div>
            </div>
          </div>

          {/* One-Click ADS-B & Satellite Replay Deep Links */}
          <div className="glass-panel p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-display text-lg text-white">2. Telemetry &amp; Flight Replay Links ({result.solar.utcIso})</h2>
                <p className="text-xs text-space-300 mt-0.5">
                  Pre-computed for {input.lat.toFixed(3)}°, {input.lng.toFixed(3)}° at your exact UTC minute.
                </p>
              </div>
              <button
                type="button"
                onClick={scanLiveNoradCatalog}
                disabled={satLoading}
                className="px-3.5 py-2 rounded border border-amber-glow/60 bg-amber-glow/15 text-amber-bright hover:bg-amber-glow/25 text-xs font-semibold shrink-0 disabled:opacity-50"
              >
                {satLoading ? 'Propagating SGP4…' : 'Scan Live NORAD Satellites (SGP4)'}
              </button>
            </div>

            {satNotice && (
              <div role="status" aria-live="polite" className="mb-4 rounded border border-space-700 bg-space-950/90 p-3 text-xs text-space-200">
                <p>{satNotice}</p>
                {satPasses && satPasses.length > 0 && (
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs font-mono">
                      <thead>
                        <tr className="border-b border-space-700 text-space-400">
                          <th className="py-1.5 pr-3">NORAD Object</th>
                          <th className="py-1.5 pr-3">Peak UTC</th>
                          <th className="py-1.5 pr-3">Max Alt</th>
                          <th className="py-1.5 pr-3">Direction</th>
                          <th className="py-1.5">Sector Match</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-space-800">
                        {satPasses.map(sp => (
                          <tr key={sp.noradId}>
                            <td className="py-1.5 pr-3 text-white">{sp.name} <span className="text-space-400">(#{sp.noradId})</span></td>
                            <td className="py-1.5 pr-3 text-amber-bright">{sp.peakUtc}</td>
                            <td className="py-1.5 pr-3">{sp.maxAltDeg}°</td>
                            <td className="py-1.5 pr-3">{sp.compassAtPeak} ({sp.azAtPeakDeg}°)</td>
                            <td className="py-1.5">
                              {sp.inSector ? (
                                <span className="text-cyan-bright font-semibold">Matches {input.compass}</span>
                              ) : (
                                <span className="text-space-400">Other sector</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {result.verificationLinks.map(link => (
                <a
                  key={link.provider}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-card p-3.5 block group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge badge-cyan">{link.provider}</span>
                    <span className="text-xs font-mono text-cyan-bright group-hover:text-white">Open ↗</span>
                  </div>
                  <div className="text-sm font-semibold text-white mt-2 group-hover:text-cyan-bright">
                    {link.label}
                  </div>
                  <p className="text-xs text-space-300 mt-1 leading-relaxed">{link.purpose}</p>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Polar Sky Dome Figure */}
        <figure className="glass-panel p-5 flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-white">Local Sky Dome</span>
            <span className="font-mono text-space-300">Looking {input.compass}</span>
          </div>
          <svg
            viewBox="0 0 300 300"
            className="w-full max-w-[260px] h-auto"
            role="img"
            aria-label={`Polar sky chart showing ${result.beacons.length} bright planets and stars above the horizon and solar azimuth at ${result.solar.sunAzDeg} degrees`}
          >
            <circle cx="150" cy="150" r="122" fill="#101512" stroke="#66736a" strokeWidth="1.25" />
            <circle cx="150" cy="150" r="81" fill="none" stroke="#35443a" strokeDasharray="3 3" />
            <circle cx="150" cy="150" r="41" fill="none" stroke="#35443a" strokeDasharray="3 3" />
            <line x1="150" y1="28" x2="150" y2="272" stroke="#35443a" strokeWidth="0.8" />
            <line x1="28" y1="150" x2="272" y2="150" stroke="#35443a" strokeWidth="0.8" />

            <text x="150" y="18" textAnchor="middle" fill="#e7e4d8" fontSize="11" fontWeight="700">N</text>
            <text x="284" y="154" textAnchor="middle" fill="#a7b0a6" fontSize="11">E</text>
            <text x="150" y="290" textAnchor="middle" fill="#a7b0a6" fontSize="11">S</text>
            <text x="16" y="154" textAnchor="middle" fill="#a7b0a6" fontSize="11">W</text>

            {/* Sun azimuth indicator on horizon */}
            <circle
              cx={sunRingPt.x}
              cy={sunRingPt.y}
              r="5.5"
              fill={result.solar.sunAltDeg >= 0 ? '#ddc28f' : '#c56a56'}
              stroke="#101512"
              strokeWidth="1.5"
            />
            <text
              x={sunRingPt.x}
              y={sunRingPt.y - 9}
              textAnchor="middle"
              fill="#ddc28f"
              fontSize="8.5"
            >
              Sun ({result.solar.sunAltDeg}°)
            </text>

            {/* Visible bright planets, Moon & Sirius */}
            {result.beacons.map(b => {
              const pt = polarToSvg(b.azDeg, b.altDeg);
              return (
                <g key={b.name}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={b.inObserverSector ? 5.5 : 3.8}
                    fill={b.inObserverSector ? '#9fc4b8' : '#d0ae6d'}
                    stroke={b.inObserverSector ? '#ffffff' : 'none'}
                    strokeWidth="1.2"
                  />
                  <text
                    x={pt.x + 7}
                    y={pt.y + 3}
                    fill={b.inObserverSector ? '#ffffff' : '#d0d3c6'}
                    fontSize="8.5"
                  >
                    {b.name.split(' ')[0]}
                  </text>
                </g>
              );
            })}

            {/* Live SGP4 passes if scanned */}
            {satPasses && satPasses.slice(0, 5).map(sp => {
              const pt = polarToSvg(sp.azAtPeakDeg, sp.maxAltDeg);
              return (
                <g key={sp.noradId}>
                  <rect
                    x={pt.x - 3}
                    y={pt.y - 3}
                    width="6"
                    height="6"
                    fill="#78a69d"
                    stroke="#ffffff"
                    strokeWidth="0.8"
                  />
                </g>
              );
            })}
          </svg>
          <figcaption className="text-xs text-space-300 mt-3 leading-relaxed w-full">
            Outer ring is the 0° horizon; inner rings mark 30° and 60° elevation.{' '}
            {result.beacons.length > 0
              ? `Visible above horizon: ${result.beacons.map(b => `${b.name.split(' ')[0]} (${b.compass} ${b.altDeg}°)`).join(', ')}.`
              : 'No major naked-eye planets currently above 0°.'}
          </figcaption>
        </figure>
      </div>

      {/* Hypothesis Ranking Matrix */}
      <section aria-labelledby="sky-hypotheses-heading" className="space-y-4">
        <div className="section-header">
          <h2 id="sky-hypotheses-heading" className="font-display text-xl text-white">
            3. Physics &amp; Geometry Hypothesis Assessment
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {result.hypotheses.map(h => {
            const st = verdictStyle(h.verdict);
            return (
              <div key={h.id} className="doc-card p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className="px-2.5 py-0.5 rounded text-xs font-semibold"
                      style={{ background: st.bg, border: `1px solid ${st.border}`, color: st.text }}
                    >
                      {h.verdict}
                    </span>
                    <span className="text-xs font-mono text-space-300">Fit index: {h.score}/100</span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1.5">{h.title}</h3>
                  <p className="text-xs text-space-300 leading-relaxed mb-3">{h.summary}</p>

                  {h.supporting.length > 0 && (
                    <ul className="space-y-1.5 text-xs text-space-100 mb-2">
                      {h.supporting.map(item => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-cyan-bright font-bold shrink-0">+</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {h.conflicting.length > 0 && (
                    <ul className="space-y-1.5 text-xs text-space-400">
                      {h.conflicting.map(item => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-red-stamp font-bold shrink-0">−</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Nearest Declassified PURSUE Government Records & Signature Case Files */}
      <section aria-labelledby="sky-archive-heading" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-5">
          <h2 id="sky-archive-heading" className="font-display text-lg text-white mb-1">
            4. Nearest Declassified Government UAP Records
          </h2>
          <p className="text-xs text-space-300 mb-4">
            Official PURSUE archive locations closest to {input.lat.toFixed(2)}°, {input.lng.toFixed(2)}°:
          </p>
          <div className="space-y-3">
            {result.nearbyArchive.map(loc => (
              <div key={loc.locationName} className="doc-card p-3.5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <strong className="text-sm text-white">{loc.locationName}</strong>
                  <span className="text-xs font-mono text-amber-bright">
                    ~{loc.distanceKm.toLocaleString()} km ({loc.docCount} {loc.docCount === 1 ? 'record' : 'records'})
                  </span>
                </div>
                <ul className="space-y-1">
                  {loc.topDocs.map(d => (
                    <li key={d.slug}>
                      <a href={`/documents/${d.slug}/`} className="text-xs text-cyan-bright hover:underline block truncate">
                        [{d.agency} · {d.year}] {d.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-5">
          <h2 className="font-display text-lg text-white mb-1">
            Signature-Matched Declassified Case Files
          </h2>
          <p className="text-xs text-space-300 mb-4">
            Compare your reported signature against official U.S. government investigations:
          </p>
          <div className="space-y-3">
            {result.signatureCaseLinks.map(item => (
              <a key={item.href} href={item.href} className="doc-card p-4 block group">
                <div className="text-sm font-semibold text-white group-hover:text-cyan-bright">
                  {item.title} →
                </div>
                <p className="text-xs text-space-300 mt-1 leading-relaxed">{item.reason}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
