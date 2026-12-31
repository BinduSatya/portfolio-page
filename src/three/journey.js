import { MathUtils } from 'three';
import { layout } from '../lib/store';
import { places } from './globe/places';
import { smooth } from './world';

// The trip is one number. -1: the first view of the home hill. 0: close to the
// character. 1 to 8: the places, in page order. 9: home again, a full lap later.
export const LAST = places.length + 1;

const HOME = 37; // degrees of the globe taken by the home hill, to each side
const STEP = (360 - HOME * 2) / places.length;
export const WALK = 7; // the character walks from -7 to 7 degrees on the hill

export const placeAngle = (i) => HOME + STEP * (i + 0.5);
const stops = [-WALK, WALK, ...places.map((_, i) => placeAngle(i)), 360 - WALK];

// Degrees the globe has turned at a point of the trip.
export const angleAt = (trip) => {
  const t = MathUtils.clamp(trip + 1, 0, stops.length - 1);
  const i = Math.min(Math.floor(t), stops.length - 2);
  return MathUtils.lerp(stops[i], stops[i + 1], t - i);
};

// Which stretch of ground an angle belongs to: -1 is the home hill. Also says
// how far it blends into the next stretch, so the land changes colour softly.
export const landAt = (degrees) => {
  const d = ((degrees % 360) + 540) % 360 - 180;
  const from = d < -HOME ? d + 360 : d;
  const index = from < HOME ? -1 : Math.min(places.length - 1, Math.floor((from - HOME) / STEP));
  const end = HOME + STEP * (index + 1);
  const next = index + 1 >= places.length ? -1 : index + 1;
  // Fades start before a border and finish after it, half on each side.
  const start = index < 0 ? -HOME : end - STEP;
  const before = index <= 0 ? (index < 0 ? places.length - 1 : -1) : index - 1;
  const soft = 3.5;
  if (end - from < soft) return [index, next, 0.5 - (0.5 * (end - from)) / soft];
  if (from - start < soft) return [index, before, 0.5 - (0.5 * (from - start)) / soft];
  return [index, index, 0];
};

export const dayAt = (trip) => (trip < 4 ? 1 - smooth(0.12, 0.75, trip) : smooth(LAST - 0.75, LAST - 0.15, trip));

// Reading position to trip position. It lingers in the middle of each section
// and travels near the edges.
export const journey = (scrollY, height) => {
  const boxes = layout.get();
  const hill = boxes.hill;
  const home = boxes['zone-home'];
  const zones = places.map((p) => boxes[p.zone]);
  if (!hill || zones.some((z) => !z)) return -1;

  const eye = height * 0.55;
  const top = (z) => z.y - z.h / 2;
  const bottom = (z) => z.y + z.h / 2;

  // The hill: turning starts with the first scroll, then the camera arrives.
  const arrive = (hill.h - height) * 0.72;
  if (scrollY < arrive) return -1 + smooth(0, 1, scrollY / arrive);
  const leave = top(zones[0]) - eye;
  if (scrollY < leave) return 0.5 * ((scrollY - arrive) / (leave - arrive)) ** 1.7;

  // Home again: finished when its section reaches the top of the window. Without
  // an endless page there is no such section, and the trip ends at the last place.
  const back = home ? (bottom(zones.at(-1)) + top(home)) / 2 - eye : Infinity;
  if (scrollY > back) {
    const left = 1 - MathUtils.clamp((scrollY - back) / (top(home) - back), 0, 1);
    return LAST - 0.5 * left ** 2;
  }

  const y = scrollY + eye;
  const start = (i) => (i === 0 ? top(zones[0]) : (bottom(zones[i - 1]) + top(zones[i])) / 2);
  let i = zones.length - 1;
  while (i > 0 && y < start(i)) i -= 1;
  const end = i < zones.length - 1 ? start(i + 1) : home ? back + eye : bottom(zones[i]);
  const v = MathUtils.clamp(((y - start(i)) / (end - start(i))) * 2 - 1, -1, 1);
  // Tall sections turn late and quickly, short ones more evenly.
  const reach = MathUtils.clamp((end - start(i)) / height, 1, 4);
  return i + 1 + 0.5 * Math.sign(v) * Math.abs(v) ** (1.4 + reach);
};
