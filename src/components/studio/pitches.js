// Rotations preserve the orthogonal passing route and its unique finish.
const route = [0, 2, 8, 6, 7];
export const pitches = [
  route,
  route.map((n) => 8 - n),
  route.map((n) => (n % 3) * 3 + 2 - Math.floor(n / 3)),
];
export const nextPitch = (index) => (index + 1) % pitches.length;
