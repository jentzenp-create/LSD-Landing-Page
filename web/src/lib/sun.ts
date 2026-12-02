// Sun math. Pure functions, safe on server and client.

/** Where the sun sits for a local hour (0-24): phase across the day and altitude above the horizon. */
export function sunForHour(hour: number) {
  // Daylight window 6:00 to 18:00 keeps the metaphor legible everywhere on earth.
  const phase = (hour - 6) / 12; // 0 at sunrise, 1 at sunset
  const up = phase > 0 && phase < 1;
  const altitude = up ? Math.sin(Math.PI * phase) : -Math.min(Math.abs(phase < 0 ? phase : phase - 1) * 4, 1) * 0.35;
  const x = up ? phase : phase <= 0 ? 0.04 : 0.96;
  return { phase, up, altitude, x };
}

export const describeSun = (hour: number) => {
  if (hour < 5) return 'The sun is down. We are not.';
  if (hour < 7) return 'The sun is coming up.';
  if (hour < 11) return 'Morning light.';
  if (hour < 14) return 'The sun is high.';
  if (hour < 17) return 'Afternoon light.';
  if (hour < 19.5) return 'The sun is going down.';
  return 'The sun is down. We are not.';
};

/** Sunrise and sunset (local Date objects) for a latitude and longitude, NOAA approximation. */
export function sunTimes(date: Date, lat: number, lng: number) {
  const rad = Math.PI / 180;
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = Math.floor((date.getTime() - start) / 86400000);
  const g = ((2 * Math.PI) / 365) * (day - 1);
  const eqtime =
    229.18 *
    (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) - Math.tan(lat * rad) * Math.tan(decl)) / rad;
  const midnight = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const rise = new Date(midnight + (720 - 4 * (lng + ha) - eqtime) * 60000);
  const set = new Date(midnight + (720 - 4 * (lng - ha) - eqtime) * 60000);
  return { rise, set };
}
