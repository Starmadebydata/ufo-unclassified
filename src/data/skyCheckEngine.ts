/**
 * Client-side Astronomical, Orbital Lighting, Planetary Beacon & Archive Spatial
 * Triage Engine for /tools/sky-check/.
 *
 * 100% deterministic browser execution — zero backend API cost, zero user location
 * telemetry sent to any server unless the user explicitly clicks "Scan Live CelesTrak TLEs".
 */

import type { MapLocation } from './toolData';

export type CompassSector = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW' | 'ZENITH';
export type ElevationBand = 'low' | 'mid' | 'high';
export type VisualPattern =
  | 'train'
  | 'steady-point'
  | 'horizon-flare'
  | 'blinking-strobe'
  | 'fireball-streak'
  | 'stationary-beacon'
  | 'structured-craft'
  | 'erratic-maneuver';
export type DurationBand = 'under-5s' | '10-90s' | '2-10m' | 'over-15m';
export type SoundReport = 'silent' | 'aircraft-hum' | 'sonic-boom';

export interface SkyObservationInput {
  /** Local ISO date YYYY-MM-DD */
  localDate: string;
  /** Local 24h time HH:MM */
  localTime: string;
  /** UTC offset in minutes (e.g. -300 for EST, +480 for UTC+8) */
  utcOffsetMinutes: number;
  lat: number;
  lng: number;
  locationLabel: string;
  compass: CompassSector;
  elevation: ElevationBand;
  pattern: VisualPattern;
  duration: DurationBand;
  sound: SoundReport;
}

export interface CelestialBeacon {
  name: string;
  kind: 'Planet' | 'Star' | 'Moon';
  altDeg: number;
  azDeg: number;
  compass: CompassSector;
  magnitude: number;
  inObserverSector: boolean;
  note: string;
}

export interface SolarShadowState {
  utcIso: string;
  sunAltDeg: number;
  sunAzDeg: number;
  sunCompass: CompassSector;
  twilightPhase: 'Daylight' | 'Civil Twilight' | 'Nautical Twilight' | 'Astronomical Twilight' | 'Deep Night';
  /** Altitude of Earth's umbra shadow directly overhead (km). 0 during daylight. */
  zenithShadowHeightKm: number;
  /** True when newly deployed 350 km Starlink trains can be sunlit while sky is dark */
  starlinkTrain350Sunlit: boolean;
  /** True when operational 550 km LEO satellites / 415 km ISS can be sunlit while sky is dark */
  leo550Sunlit: boolean;
  /** True when observer is looking toward the below-horizon sun during Starlink horizon-flare geometry */
  inHorizonFlareWindow: boolean;
  /** True when within 90 min of standard 00:00 UTC or 12:00 UTC NWS radiosonde balloon launches */
  inRadiosondeWindow: boolean;
}

export interface TriageHypothesis {
  id: string;
  title: string;
  verdict: 'High Plausibility' | 'Moderate Plausibility' | 'Low / Physics Conflict' | 'Requires Sensor Correlation';
  score: number;
  summary: string;
  supporting: string[];
  conflicting: string[];
}

export interface NearbyArchiveMatch {
  locationName: string;
  distanceKm: number;
  precision: string;
  docCount: number;
  topDocs: {
    slug: string;
    title: string;
    agency: string;
    year: number;
    release: string;
  }[];
}

export interface VerificationLink {
  label: string;
  provider: string;
  url: string;
  purpose: string;
}

export interface LiveSatellitePass {
  name: string;
  noradId: string;
  group: 'Space Station' | 'Bright LEO' | 'Starlink';
  peakUtc: string;
  maxAltDeg: number;
  azAtPeakDeg: number;
  compassAtPeak: CompassSector;
  rangeKm: number;
  sunlit: boolean;
  inSector: boolean;
}

export interface SkyTriageResult {
  solar: SolarShadowState;
  beacons: CelestialBeacon[];
  hypotheses: TriageHypothesis[];
  verificationLinks: VerificationLink[];
  nearbyArchive: NearbyArchiveMatch[];
  signatureCaseLinks: { title: string; href: string; reason: string }[];
}

export const PRESET_CITIES: { label: string; lat: number; lng: number; offsetMin: number }[] = [
  { label: 'Washington, D.C., USA', lat: 38.9072, lng: -77.0369, offsetMin: -300 },
  { label: 'New York, NY, USA', lat: 40.7128, lng: -74.006, offsetMin: -300 },
  { label: 'Los Angeles, CA, USA', lat: 34.0522, lng: -118.2437, offsetMin: -480 },
  { label: 'Phoenix, AZ, USA', lat: 33.4484, lng: -112.074, offsetMin: -420 },
  { label: 'Albuquerque / Sandia, NM, USA', lat: 35.0844, lng: -106.6504, offsetMin: -420 },
  { label: 'Las Vegas, NV, USA', lat: 36.1699, lng: -115.1398, offsetMin: -480 },
  { label: 'Denver / Colorado Springs, CO, USA', lat: 39.7392, lng: -104.9903, offsetMin: -420 },
  { label: 'Chicago, IL, USA', lat: 41.8781, lng: -87.6298, offsetMin: -360 },
  { label: 'Dallas / Amarillo, TX, USA', lat: 32.7767, lng: -96.797, offsetMin: -360 },
  { label: 'Miami / Jacksonville, FL, USA', lat: 25.7617, lng: -80.1918, offsetMin: -300 },
  { label: 'Seattle, WA, USA', lat: 47.6062, lng: -122.3321, offsetMin: -480 },
  { label: 'Virginia Beach / W-72, VA, USA', lat: 36.8529, lng: -75.978, offsetMin: -300 },
  { label: 'London, United Kingdom', lat: 51.5074, lng: -0.1278, offsetMin: 0 },
  { label: 'Paris / Toulouse, France', lat: 48.8566, lng: 2.3522, offsetMin: 60 },
  { label: 'Frankfurt / Berlin, Germany', lat: 50.1109, lng: 8.6821, offsetMin: 60 },
  { label: 'Toronto, Canada', lat: 43.6532, lng: -79.3832, offsetMin: -300 },
  { label: 'Tokyo, Japan', lat: 35.6762, lng: 139.6503, offsetMin: 540 },
  { label: 'Sydney, Australia', lat: -33.8688, lng: 151.2093, offsetMin: 660 },
  { label: 'São Paulo, Brazil', lat: -23.5505, lng: -46.6333, offsetMin: -180 },
];

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const EARTH_RADIUS_KM = 6371;

const COMPASS_AZ: Record<Exclude<CompassSector, 'ZENITH'>, number> = {
  N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315,
};

function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export function azToCompass(azDeg: number): CompassSector {
  const dirs: Exclude<CompassSector, 'ZENITH'>[] = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(norm360(azDeg) / 45) % 8;
  return dirs[idx];
}

function angularAzDiff(a: number, b: number): number {
  const d = Math.abs(norm360(a) - norm360(b));
  return d > 180 ? 360 - d : d;
}

function matchesObserverSector(altDeg: number, azDeg: number, compass: CompassSector, elevation: ElevationBand): boolean {
  if (altDeg < 0) return false;
  if (compass === 'ZENITH') return altDeg >= 50;
  const targetAz = COMPASS_AZ[compass];
  const azOk = angularAzDiff(azDeg, targetAz) <= 50;
  const altOk =
    elevation === 'low' ? altDeg <= 32 :
    elevation === 'mid' ? altDeg >= 12 && altDeg <= 68 :
    altDeg >= 48;
  return azOk && altOk;
}

export function parseUtcDate(localDate: string, localTime: string, utcOffsetMinutes: number): Date {
  const [y, m, d] = localDate.split('-').map(Number);
  const [hh, mm] = localTime.split(':').map(Number);
  if (!y || !m || !d || Number.isNaN(hh) || Number.isNaN(mm)) {
    return new Date();
  }
  const utcMs = Date.UTC(y, m - 1, d, hh, mm, 0) - utcOffsetMinutes * 60_000;
  return new Date(utcMs);
}

function toJulianDate(date: Date): number {
  return date.getTime() / 86_400_000 + 2440587.5;
}

function raDecToAltAz(raDeg: number, decDeg: number, latDeg: number, lngDeg: number, jd: number): { altDeg: number; azDeg: number } {
  const T = (jd - 2451545.0) / 36525.0;
  const gmst = norm360(
    280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - (T * T * T) / 38710000.0
  );
  const lst = norm360(gmst + lngDeg);
  const ha = (lst - raDeg) * DEG2RAD;
  const dec = decDeg * DEG2RAD;
  const lat = latDeg * DEG2RAD;

  const sinAlt = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha);
  const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt)));

  const y = -Math.sin(ha) * Math.cos(dec);
  const x = Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(ha);
  const az = norm360(Math.atan2(y, x) * RAD2DEG);

  return { altDeg: Number((alt * RAD2DEG).toFixed(1)), azDeg: Number(az.toFixed(1)) };
}

function sunRaDec(jd: number): { raDeg: number; decDeg: number; lonDeg: number; rAu: number; epsRad: number } {
  const n = jd - 2451545.0;
  const L = norm360(280.460 + 0.9856474 * n);
  const g = norm360(357.528 + 0.9856003 * n) * DEG2RAD;
  const lambda = norm360(L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
  const rAu = 1.00014 - 0.01671 * Math.cos(g) - 0.00014 * Math.cos(2 * g);
  const epsRad = (23.439 - 0.0000004 * n) * DEG2RAD;
  const lamRad = lambda * DEG2RAD;

  const ra = norm360(Math.atan2(Math.cos(epsRad) * Math.sin(lamRad), Math.cos(lamRad)) * RAD2DEG);
  const dec = Math.asin(Math.sin(epsRad) * Math.sin(lamRad)) * RAD2DEG;
  return { raDeg: ra, decDeg: dec, lonDeg: lambda, rAu, epsRad };
}

export function computeSolarState(dateUtc: Date, lat: number, lng: number): SolarShadowState {
  const jd = toJulianDate(dateUtc);
  const sun = sunRaDec(jd);
  const { altDeg, azDeg } = raDecToAltAz(sun.raDeg, sun.decDeg, lat, lng, jd);

  let twilightPhase: SolarShadowState['twilightPhase'] = 'Deep Night';
  if (altDeg >= -0.83) twilightPhase = 'Daylight';
  else if (altDeg >= -6) twilightPhase = 'Civil Twilight';
  else if (altDeg >= -12) twilightPhase = 'Nautical Twilight';
  else if (altDeg >= -18) twilightPhase = 'Astronomical Twilight';

  let zenithShadowHeightKm = 0;
  if (altDeg < 0) {
    const depRad = Math.min(89.5, Math.abs(altDeg)) * DEG2RAD;
    zenithShadowHeightKm = Math.round(EARTH_RADIUS_KM * (1 / Math.cos(depRad) - 1));
  }

  // Satellite sunlit geometry: dark enough on ground (< -3 deg) AND orbit higher than shadow cone
  const darkSky = altDeg <= -3;
  // Off-zenith toward the sun horizon, satellites remain sunlit slightly deeper than zenith shadow height
  const starlinkTrain350Sunlit = darkSky && altDeg >= -21;
  const leo550Sunlit = darkSky && altDeg >= -27;
  const inHorizonFlareWindow = altDeg <= -8 && altDeg >= -28;

  const utcMinutesOfDay = dateUtc.getUTCHours() * 60 + dateUtc.getUTCMinutes();
  // NWS launches radiosondes twice daily at ~23:00–00:30 UTC and ~11:00–12:30 UTC
  const dist00 = Math.min(utcMinutesOfDay, 1440 - utcMinutesOfDay);
  const dist12 = Math.abs(utcMinutesOfDay - 720);
  const inRadiosondeWindow = dist00 <= 90 || dist12 <= 90;

  return {
    utcIso: dateUtc.toISOString().replace('.000Z', 'Z'),
    sunAltDeg: altDeg,
    sunAzDeg: azDeg,
    sunCompass: azToCompass(azDeg),
    twilightPhase,
    zenithShadowHeightKm,
    starlinkTrain350Sunlit,
    leo550Sunlit,
    inHorizonFlareWindow,
    inRadiosondeWindow,
  };
}

interface PlanetElements {
  name: string;
  mag: number;
  note: string;
  N0: number; Nd: number;
  i0: number; id: number;
  w0: number; wd: number;
  a: number;
  e0: number; ed: number;
  M0: number; Md: number;
}

// Paul Schlyter J2000 orbital elements (d = JD - 2451543.5)
const PLANETS: PlanetElements[] = [
  {
    name: 'Venus', mag: -4.2,
    note: 'Brightest planet; low on the western dusk or eastern dawn horizon, frequently misidentified as a hovering or "following" orb.',
    N0: 76.6799, Nd: 2.46590e-5, i0: 3.3946, id: 2.75e-8, w0: 54.8910, wd: 1.38374e-5,
    a: 0.723330, e0: 0.006773, ed: -1.302e-9, M0: 48.0052, Md: 1.6021302244,
  },
  {
    name: 'Jupiter', mag: -2.4,
    note: 'Second-brightest planet; steady white-gold beacon visible across the night sky.',
    N0: 100.4542, Nd: 2.76854e-5, i0: 1.3030, id: -1.557e-7, w0: 273.8777, wd: 1.64505e-5,
    a: 5.20256, e0: 0.048498, ed: 4.469e-9, M0: 19.8950, Md: 0.0830853001,
  },
  {
    name: 'Mars', mag: 0.4,
    note: 'Distinctive orange-red hue; often reported as a stationary amber or red orb.',
    N0: 49.5574, Nd: 2.11081e-5, i0: 1.8497, id: -1.78e-8, w0: 286.5016, wd: 2.92961e-5,
    a: 1.523688, e0: 0.093405, ed: 2.516e-9, M0: 18.6021, Md: 0.5240207766,
  },
  {
    name: 'Saturn', mag: 0.7,
    note: 'Steady pale-yellow point moving along the ecliptic.',
    N0: 113.6634, Nd: 2.38980e-5, i0: 2.4886, id: -1.081e-7, w0: 339.3939, wd: 2.97661e-5,
    a: 9.55475, e0: 0.055546, ed: -9.499e-9, M0: 316.9670, Md: 0.0334442282,
  },
];

function computePlanetRaDec(p: PlanetElements, jd: number, sunLonDeg: number, sunR: number, epsRad: number): { raDeg: number; decDeg: number } {
  const d = jd - 2451543.5;
  const N = norm360(p.N0 + p.Nd * d) * DEG2RAD;
  const inc = (p.i0 + p.id * d) * DEG2RAD;
  const w = norm360(p.w0 + p.wd * d) * DEG2RAD;
  const e = p.e0 + p.ed * d;
  const M = norm360(p.M0 + p.Md * d) * DEG2RAD;

  let E = M + e * Math.sin(M) * (1.0 + e * Math.cos(M));
  for (let k = 0; k < 4; k++) {
    E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  }
  const xv = p.a * (Math.cos(E) - e);
  const yv = p.a * (Math.sqrt(1.0 - e * e) * Math.sin(E));
  const v = Math.atan2(yv, xv);
  const r = Math.hypot(xv, yv);

  const xh = r * (Math.cos(N) * Math.cos(v + w) - Math.sin(N) * Math.sin(v + w) * Math.cos(inc));
  const yh = r * (Math.sin(N) * Math.cos(v + w) + Math.cos(N) * Math.sin(v + w) * Math.cos(inc));
  const zh = r * (Math.sin(v + w) * Math.sin(inc));

  const xs = sunR * Math.cos(sunLonDeg * DEG2RAD);
  const ys = sunR * Math.sin(sunLonDeg * DEG2RAD);

  const xg = xh + xs;
  const yg = yh + ys;
  const zg = zh;

  const xe = xg;
  const ye = yg * Math.cos(epsRad) - zg * Math.sin(epsRad);
  const ze = yg * Math.sin(epsRad) + zg * Math.cos(epsRad);

  const raDeg = norm360(Math.atan2(ye, xe) * RAD2DEG);
  const decDeg = Math.atan2(ze, Math.hypot(xe, ye)) * RAD2DEG;
  return { raDeg, decDeg };
}

function computeMoonRaDecAndPhase(jd: number, sunLonDeg: number, epsRad: number): { raDeg: number; decDeg: number; illumPct: number } {
  const n = jd - 2451545.0;
  const L = norm360(218.316 + 13.176396 * n);
  const M = norm360(134.963 + 13.064993 * n) * DEG2RAD;
  const F = norm360(93.272 + 13.229350 * n) * DEG2RAD;

  const lon = norm360(L + 6.289 * Math.sin(M));
  const lat = 5.128 * Math.sin(F);

  const lonRad = lon * DEG2RAD;
  const latRad = lat * DEG2RAD;
  const x = Math.cos(latRad) * Math.cos(lonRad);
  const y = Math.cos(epsRad) * Math.cos(latRad) * Math.sin(lonRad) - Math.sin(epsRad) * Math.sin(latRad);
  const z = Math.sin(epsRad) * Math.cos(latRad) * Math.sin(lonRad) + Math.cos(epsRad) * Math.sin(latRad);

  const raDeg = norm360(Math.atan2(y, x) * RAD2DEG);
  const decDeg = Math.asin(Math.max(-1, Math.min(1, z))) * RAD2DEG;
  const elong = angularAzDiff(lon, sunLonDeg) * DEG2RAD;
  const illumPct = Math.round(((1 - Math.cos(elong)) / 2) * 100);
  return { raDeg, decDeg, illumPct };
}

export function computeBrightBeacons(
  dateUtc: Date,
  lat: number,
  lng: number,
  compass: CompassSector,
  elevation: ElevationBand
): CelestialBeacon[] {
  const jd = toJulianDate(dateUtc);
  const sun = sunRaDec(jd);
  const results: CelestialBeacon[] = [];

  for (const p of PLANETS) {
    const { raDeg, decDeg } = computePlanetRaDec(p, jd, sun.lonDeg, sun.rAu, sun.epsRad);
    const { altDeg, azDeg } = raDecToAltAz(raDeg, decDeg, lat, lng, jd);
    if (altDeg > 0) {
      results.push({
        name: p.name,
        kind: 'Planet',
        altDeg,
        azDeg,
        compass: azToCompass(azDeg),
        magnitude: p.mag,
        inObserverSector: matchesObserverSector(altDeg, azDeg, compass, elevation),
        note: p.note,
      });
    }
  }

  // Moon
  const moon = computeMoonRaDecAndPhase(jd, sun.lonDeg, sun.epsRad);
  const moonHorizontal = raDecToAltAz(moon.raDeg, moon.decDeg, lat, lng, jd);
  if (moonHorizontal.altDeg > 0) {
    results.push({
      name: `Moon (${moon.illumPct}% illuminated)`,
      kind: 'Moon',
      altDeg: moonHorizontal.altDeg,
      azDeg: moonHorizontal.azDeg,
      compass: azToCompass(moonHorizontal.azDeg),
      magnitude: -10,
      inObserverSector: matchesObserverSector(moonHorizontal.altDeg, moonHorizontal.azDeg, compass, elevation),
      note: 'Bright moonlight behind broken clouds frequently creates an illusion of silent gliding motion.',
    });
  }

  // Sirius & Arcturus (top atmospheric scintillation triggers)
  const stars = [
    {
      name: 'Sirius (Alpha Canis Majoris)',
      raDeg: 101.287,
      decDeg: -16.716,
      mag: -1.46,
      note: 'Brightest star in the night sky; below 20° elevation, atmospheric refraction makes Sirius flash intense red, green, and blue.',
    },
    {
      name: 'Arcturus (Alpha Boötis)',
      raDeg: 213.915,
      decDeg: 19.182,
      mag: -0.05,
      note: 'Bright orange-gold star; frequently reported as a pulsing amber light when low on the horizon.',
    },
  ];
  for (const s of stars) {
    const { altDeg, azDeg } = raDecToAltAz(s.raDeg, s.decDeg, lat, lng, jd);
    if (altDeg > 0) {
      results.push({
        name: s.name,
        kind: 'Star',
        altDeg,
        azDeg,
        compass: azToCompass(azDeg),
        magnitude: s.mag,
        inObserverSector: matchesObserverSector(altDeg, azDeg, compass, elevation),
        note: s.note,
      });
    }
  }

  results.sort((a, b) => Number(b.inObserverSector) - Number(a.inObserverSector) || a.magnitude - b.magnitude);
  return results;
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const dLat = (lat2 - lat1) * DEG2RAD;
  const dLng = (lng2 - lng1) * DEG2RAD;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * DEG2RAD) * Math.cos(lat2 * DEG2RAD) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a)));
}

export function evaluateSkyObservation(
  input: SkyObservationInput,
  archiveLocations: MapLocation[]
): SkyTriageResult {
  const dateUtc = parseUtcDate(input.localDate, input.localTime, input.utcOffsetMinutes);
  const solar = computeSolarState(dateUtc, input.lat, input.lng);
  const beacons = computeBrightBeacons(dateUtc, input.lat, input.lng, input.compass, input.elevation);
  const matchingBeacon = beacons.find(b => b.inObserverSector);

  const observerAz = input.compass === 'ZENITH' ? solar.sunAzDeg : COMPASS_AZ[input.compass];
  const lookingTowardSunAz = input.compass !== 'ZENITH' && angularAzDiff(observerAz, solar.sunAzDeg) <= 50;

  const hypotheses: TriageHypothesis[] = [];

  // 1. Starlink Train (recent launch)
  {
    let score = 15;
    const sup: string[] = [];
    const con: string[] = [];
    if (input.pattern === 'train') {
      score += 60;
      sup.push('Reported "line / train of evenly spaced lights" is the signature geometry of newly deployed Starlink satellites.');
    } else {
      con.push('Visual description was not a multi-object linear train.');
    }
    if (solar.starlinkTrain350Sunlit) {
      score += 22;
      sup.push(`Solar depression (${solar.sunAltDeg}°) leaves 350–400 km low-orbit deployment trains directly sunlit against a dark sky.`);
    } else if (solar.sunAltDeg > -3) {
      score -= 35;
      con.push(`Sky was too bright (Sun altitude ${solar.sunAltDeg}°) to see sunlit Starlink satellites.`);
    } else {
      score -= 40;
      con.push(`At ${solar.sunAltDeg}° solar depression (zenith shadow ${solar.zenithShadowHeightKm.toLocaleString()} km), 350 km Starlink trains sit inside Earth's umbra shadow and cannot reflect sunlight.`);
    }
    if (input.sound !== 'silent') {
      score -= 30;
      con.push('Orbital satellites at 350+ km produce zero audible sound on the ground.');
    }
    hypotheses.push({
      id: 'starlink-train',
      title: 'Newly Deployed Starlink Satellite Train (340–400 km LEO)',
      verdict: score >= 70 ? 'High Plausibility' : score >= 40 ? 'Moderate Plausibility' : 'Low / Physics Conflict',
      score: Math.max(0, Math.min(98, score)),
      summary: 'Fresh SpaceX Starlink batches travel in a tight "string of pearls" for 1–5 days after launch before dispersing into higher operational orbits.',
      supporting: sup,
      conflicting: con,
    });
  }

  // 2. Starlink Horizon Flare / Single LEO Satellite / ISS
  {
    let score = 20;
    const sup: string[] = [];
    const con: string[] = [];
    if (input.pattern === 'horizon-flare' || input.pattern === 'steady-point') {
      score += 40;
      sup.push('Steady non-blinking glide or brief specular flare matches an orbital satellite or Starlink chassis glint.');
    }
    if (solar.inHorizonFlareWindow && lookingTowardSunAz && input.elevation === 'low') {
      score += 35;
      sup.push(`Classic Starlink Horizon Flare geometry: observer looked ${input.compass} (near below-horizon Sun at ${solar.sunCompass}, ${solar.sunAltDeg}°) below 20° elevation.`);
    } else if (solar.leo550Sunlit) {
      score += 18;
      sup.push(`550 km operational LEO shells and the 415 km ISS remain sunlit at ${solar.sunAltDeg}° solar altitude.`);
    } else {
      score -= 35;
      con.push(`Earth's shadow (${solar.zenithShadowHeightKm.toLocaleString()} km overhead) blocks sunlight from 400–550 km LEO satellites at this hour.`);
    }
    if (input.duration === 'over-15m') {
      score -= 25;
      con.push('Individual LEO satellites cross the sky in 3–7 minutes (though sequential Starlink flares in one sector can repeat for 20+ minutes).');
    }
    if (input.pattern === 'erratic-maneuver') {
      score -= 40;
      con.push('Satellites follow strictly ballistic Keplerian arcs and cannot execute sharp turns or hover.');
    }
    hypotheses.push({
      id: 'leo-satellite-flare',
      title: 'Starlink Horizon Flare, ISS, or Sunlit LEO Satellite',
      verdict: score >= 70 ? 'High Plausibility' : score >= 40 ? 'Moderate Plausibility' : 'Low / Physics Conflict',
      score: Math.max(0, Math.min(96, score)),
      summary: 'Pilots and ground observers frequently report "racetrack" orbs low over the northern/western horizon when sunlight glints off successive Starlink flat-panel buses.',
      supporting: sup,
      conflicting: con,
    });
  }

  // 3. Aircraft (ADS-B)
  {
    let score = 30;
    const sup: string[] = [];
    const con: string[] = [];
    if (input.pattern === 'blinking-strobe') {
      score += 52;
      sup.push('Periodic flashing red/green/white lights match FAA/ICAO navigation and anti-collision strobes.');
    } else if (input.pattern === 'steady-point' || input.pattern === 'stationary-beacon') {
      score += 22;
      sup.push('An aircraft flying head-on with landing lights on appears stationary for 1–3 minutes before banking away.');
    }
    if (input.sound === 'aircraft-hum') {
      score += 30;
      sup.push('Audible engine, jet, or rotor noise strongly indicates atmospheric propulsion.');
    } else if (input.sound === 'silent' && input.elevation === 'low') {
      sup.push('Distant aircraft >15 km away or upwind regularly appear silent from the ground.');
    }
    if (input.duration === 'under-5s') {
      score -= 25;
      con.push('Sub-5-second visibility is unusually brief for conventional aircraft lighting.');
    }
    hypotheses.push({
      id: 'aircraft-adsb',
      title: 'Commercial, Private, or Military Aircraft / Drone (ADS-B Check)',
      verdict: score >= 68 ? 'High Plausibility' : score >= 40 ? 'Moderate Plausibility' : 'Low / Physics Conflict',
      score: Math.max(5, Math.min(95, score)),
      summary: 'Head-on landing lights, high-altitude contrails at twilight, and formation military flights account for a large share of FAA and AARO reports.',
      supporting: sup,
      conflicting: con,
    });
  }

  // 4. Astronomical Planet or Scintillating Star
  {
    let score = 15;
    const sup: string[] = [];
    const con: string[] = [];
    if (matchingBeacon) {
      score += 50;
      sup.push(`${matchingBeacon.name} (mag ${matchingBeacon.magnitude}) was positioned directly in your ${matchingBeacon.compass} sky at ${matchingBeacon.altDeg}° altitude.`);
    } else {
      con.push(`No major bright planet (Venus/Jupiter/Mars/Saturn), Moon, or Sirius matched the ${input.compass} / ${input.elevation} sector.`);
    }
    if (input.pattern === 'stationary-beacon') {
      score += 28;
      sup.push('Long-duration stationary/slow-drifting brilliance matches sidereal rotation (15° per hour).');
    } else if (input.duration !== 'over-15m') {
      score -= 15;
    }
    hypotheses.push({
      id: 'celestial-beacon',
      title: 'Bright Planet (Venus / Jupiter) or Atmospheric Star Scintillation',
      verdict: score >= 68 ? 'High Plausibility' : score >= 40 ? 'Moderate Plausibility' : 'Low / Physics Conflict',
      score: Math.max(0, Math.min(95, score)),
      summary: 'Autokinesis (eye movement against dark sky) and low-horizon temperature inversions regularly make Venus or Sirius appear to bob, flash colors, or pace a moving car.',
      supporting: sup,
      conflicting: con,
    });
  }

  // 5. Meteor / Bolide / Re-entry
  {
    let score = 10;
    const sup: string[] = [];
    const con: string[] = [];
    if (input.pattern === 'fireball-streak') {
      score += 65;
      sup.push('Luminous streak, green/orange plasma glow, or fragmentation trail matches a meteor bolide or orbital debris re-entry.');
    }
    if (input.duration === 'under-5s') {
      score += 25;
      sup.push('Sub-5-second duration fits natural meteor velocities (11–72 km/s).');
    } else if (input.duration === '10-90s' && input.pattern === 'fireball-streak') {
      score += 18;
      sup.push('A 10–90 second slow fragmentation streak across the sky is characteristic of decaying rocket-body / satellite re-entry (~7.8 km/s).');
    } else {
      score -= 25;
      con.push('Multi-minute persistence rules out meteors and orbital re-entries.');
    }
    if (input.sound === 'sonic-boom') {
      score += 15;
      sup.push('Deep bolides occasionally produce delayed sonic booms.');
    }
    hypotheses.push({
      id: 'meteor-reentry',
      title: 'Meteor Bolide or Orbital Space-Debris Re-entry',
      verdict: score >= 68 ? 'High Plausibility' : score >= 40 ? 'Moderate Plausibility' : 'Low / Physics Conflict',
      score: Math.max(0, Math.min(96, score)),
      summary: 'Nickel-magnesium meteoroids frequently burn emerald green—the leading physical candidate studied in the 1948–1951 New Mexico Green Fireball files.',
      supporting: sup,
      conflicting: con,
    });
  }

  // 6. Radiosonde / High-Altitude Balloon
  {
    let score = 18;
    const sup: string[] = [];
    const con: string[] = [];
    if (solar.inRadiosondeWindow) {
      score += 25;
      sup.push(`Observation time (${solar.utcIso.slice(11, 16)} UTC) falls inside the global 00:00 / 12:00 UTC NWS weather-balloon launch window.`);
    }
    if (solar.sunAltDeg >= -10 && solar.sunAltDeg <= 15) {
      score += 22;
      sup.push('High-altitude latex/mylar balloons at 80,000–100,000 ft gleam brilliantly against dusk, dawn, or daytime skies.');
    }
    if (input.duration === 'over-15m' || input.duration === '2-10m') {
      score += 20;
      sup.push('Slow wind-driven drift over several minutes matches stratospheric balloon profiles (AARO reports balloons account for >50% of resolved military cases).');
    }
    if (input.pattern === 'erratic-maneuver' || input.pattern === 'fireball-streak') {
      score -= 35;
      con.push('Unpowered balloons drift passively with upper-air wind shear.');
    }
    hypotheses.push({
      id: 'high-altitude-balloon',
      title: 'High-Altitude Weather, Research, or Mylar Balloon',
      verdict: score >= 65 ? 'High Plausibility' : score >= 40 ? 'Moderate Plausibility' : 'Low / Physics Conflict',
      score: Math.max(0, Math.min(90, score)),
      summary: 'In AARO statistics across PURSUE releases, high-altitude balloons and party/solar mylar envelopes represent the single most common resolved UAP category.',
      supporting: sup,
      conflicting: con,
    });
  }

  // 7. Genuinely Anomalous / Multi-Sensor Check Warranted
  {
    let score = 15;
    const sup: string[] = [];
    const con: string[] = [];
    if (input.pattern === 'structured-craft') {
      score += 35;
      sup.push('Clear close-range geometric hull or silhouette (triangle, disc, cylinder) cannot be explained by point-source starlight or distant satellite glints.');
    }
    if (input.pattern === 'erratic-maneuver') {
      score += 38;
      sup.push('Abrupt non-ballistic acceleration or instantaneous heading change conflicts with orbital mechanics and passive wind drift.');
    }
    if (!solar.leo550Sunlit && solar.sunAltDeg < -27 && (input.pattern === 'steady-point' || input.pattern === 'train')) {
      score += 22;
      sup.push('Self-luminous high-altitude movement deep inside Earth’s midnight umbra rules out sunlit LEO satellites.');
    }
    if (score < 45) {
      con.push('One or more conventional aerospace or astronomical mechanisms remains physically consistent with the reported parameters.');
    }
    hypotheses.push({
      id: 'unresolved-anomalous',
      title: 'Unexplained Signature — Multi-Sensor & Archive Correlation Recommended',
      verdict: score >= 55 ? 'Requires Sensor Correlation' : 'Low / Physics Conflict',
      score: Math.max(10, Math.min(92, score)),
      summary: 'Even in military PURSUE records, visual witness accounts alone rarely close a case without synchronized ADS-B, radar, and optical sensor telemetry.',
      supporting: sup,
      conflicting: con,
    });
  }

  hypotheses.sort((a, b) => b.score - a.score);

  // Build precision verification links
  const yyyy = dateUtc.getUTCFullYear();
  const mm = String(dateUtc.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dateUtc.getUTCDate()).padStart(2, '0');
  const hh = String(dateUtc.getUTCHours()).padStart(2, '0');
  const mi = String(dateUtc.getUTCMinutes()).padStart(2, '0');

  const verificationLinks: VerificationLink[] = [
    {
      label: `Replay ADS-B Aircraft at ${yyyy}-${mm}-${dd} ${hh}:${mi} UTC`,
      provider: 'ADS-B Exchange',
      url: `https://globe.adsbexchange.com/?replay=${yyyy}-${mm}-${dd}-${hh}:${mi}&lat=${input.lat.toFixed(4)}&lon=${input.lng.toFixed(4)}&zoom=9`,
      purpose: 'Inspect every transponder-equipped commercial, private, and military aircraft over your coordinates at that exact UTC minute.',
    },
    {
      label: `Check Satellite & Starlink Passes (${input.lat.toFixed(2)}°, ${input.lng.toFixed(2)}°)`,
      provider: 'Heavens-Above',
      url: `https://www.heavens-above.com/AllSats.aspx?lat=${input.lat.toFixed(4)}&lng=${input.lng.toFixed(4)}&loc=${encodeURIComponent(input.locationLabel || 'Observer')}&alt=0&tz=UCT`,
      purpose: 'Cross-check cataloged satellite passes, ISS transits, and visual magnitudes for your exact latitude and longitude.',
    },
    {
      label: `Check Starlink Train Visibility Window`,
      provider: 'FindStarlink',
      url: `https://findstarlink.com/#${input.lat.toFixed(2)},North,${Math.abs(input.lng).toFixed(2)},${input.lng < 0 ? 'West' : 'East'};3`,
      purpose: 'Verify whether a recently launched SpaceX Starlink deployment train crossed your local horizon.',
    },
    {
      label: `Search AMS Fireball & Re-entry Logs (${yyyy})`,
      provider: 'American Meteor Society',
      url: `https://fireball.amsmeteors.org/members/imo_view/browse_events?country=-1&year=${yyyy}`,
      purpose: 'Check corroborated multi-witness meteor bolide and space-debris re-entry trajectories reported on the same date.',
    },
  ];

  // Nearest official declassified PURSUE archive locations
  const nearbyArchive: NearbyArchiveMatch[] = archiveLocations
    .map(loc => ({
      locationName: loc.name,
      distanceKm: haversineKm(input.lat, input.lng, loc.lat, loc.lng),
      precision: loc.precision,
      docCount: loc.docs.length,
      topDocs: loc.docs.slice(0, 3).map(d => ({
        slug: d.slug,
        title: d.title,
        agency: d.agency,
        year: d.year,
        release: d.release,
      })),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 4);

  // Signature-matched declassified case files
  const signatureCaseLinks: { title: string; href: string; reason: string }[] = [];
  if (input.pattern === 'structured-craft') {
    signatureCaseLinks.push({
      title: 'Triangular UAP Living Case File (2002–2026)',
      href: '/topics/triangular-uap-case-file/',
      reason: 'Compares AARO Memorandum DOW-UAP-D176 and FBI FD-302 low-altitude silent triangle witness interviews.',
    });
  }
  if (input.pattern === 'fireball-streak') {
    signatureCaseLinks.push({
      title: 'Green Fireballs & Sandia Base Case File (1948–1951)',
      href: '/topics/green-fireballs-sandia-1948-1951/',
      reason: 'Examines 209 luminous fireball sightings near New Mexico nuclear sites and the 1949 Los Alamos conference.',
    });
  }
  if (input.pattern === 'horizon-flare' || input.pattern === 'steady-point' || input.pattern === 'train') {
    signatureCaseLinks.push({
      title: 'Western U.S. Orbs Analysis (AARO ~60% Explained / ~40% Unresolved)',
      href: '/blog/western-us-orbs-release-03-analysis/',
      reason: 'Shows how AARO separated military flares and satellite/aircraft lights from genuinely unresolved multi-agent reports.',
    });
  }
  if (input.pattern === 'erratic-maneuver') {
    signatureCaseLinks.push({
      title: 'DOW-UAP-D165 North America Radar Track & Syrian Instant Acceleration',
      href: '/blog/syrian-uap-instant-acceleration-release-02-analysis/',
      reason: 'Demonstrates why sensor gimbal slews, parallax, and unlinked radar hits must be ruled out before claiming extreme acceleration.',
    });
  }
  signatureCaseLinks.push({
    title: 'PURSUE Release 09 FAA SkyWatch Pilot Incident Reports (2015–2024)',
    href: '/topics/pursue-release-09/',
    reason: 'Inspects 12 declassified Federal Aviation Administration civil and military airspace UAP reports.',
  });

  return {
    solar,
    beacons,
    hypotheses,
    verificationLinks,
    nearbyArchive,
    signatureCaseLinks: signatureCaseLinks.slice(0, 3),
  };
}
