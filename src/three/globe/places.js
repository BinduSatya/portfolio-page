import {
  bank, braces, cargoShip, certificate, charminar, chipTile, cloud, college, containers, conveyor, crane, dbStack,
  flag, flower, gateway, growth, keycap, letter, library, medal, monitor, mortarboard, network, padlock, palm,
  papers, paperPlane, peak, pine, pipeline, postbox, rack, tenants, tower, tree, trophy, wave,
} from './models';

// One place per section, in page order. Together they circle the planet. What
// stands there tells the same story as the section itself.
//   day/night: [sky at the top, sky at the horizon, ground, ground]
//   things:    [model, x along the ground, { back, scale, spin, info }]
//   info:      which pop-up a click opens (data/landmarks.js), if any
// Large things stand out to the sides (|x| > 5); the middle, which sits behind
// the text, only gets low ones.
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export const places = [
  {
    // From mechanical engineering at NIT Warangal to multi-tenant software on AWS
    zone: 'zone-about', stars: 0.35, gears: [[-9.6, 1.7]],
    day: ['#7cc0ec', '#ffe9d2', '#a8d47c', '#97c86c'], night: ['#2a1f5c', '#8c3f66', '#5b3350', '#6e4058'],
    things: [
      [college, -6.6, { info: 'nit', scale: 1.15, spin: 0.25 }], [tree, -4.4, { back: 0.9, scale: 0.8 }], [mortarboard, -2.2, { back: 1.5, scale: 0.6 }],
      [tenants, 6.3, { info: 'tenants', spin: -0.2 }], [cloud, 9.2, { back: 0.3, scale: 1.15, spin: -0.2 }],
      [() => dbStack(), 2.4, { back: 1.5, scale: 0.55 }], [() => palm(1.4), 4.3, { back: 0.9 }],
    ],
  },
  {
    // The stack: code, keys, databases, chips and models
    zone: 'zone-skills', stars: 0.1,
    day: ['#ffbf94', '#fff0dc', '#efc391', '#e6b480'], night: ['#2b1a3f', '#8a4630', '#5c2f2d', '#6d3a30'],
    things: [
      [() => monitor(3), -7.0, { scale: 1.35, spin: 0.3 }], [() => keycap('#f7437a'), -9.3, { scale: 1.1, spin: 0.5 }], [() => keycap('#3aa7f0'), -5.0, { back: 0.5, scale: 0.7, spin: 0.2 }],
      [dbStack, 5.6, { info: 'database', scale: 1.3 }], [() => monitor(8), 7.5, { back: 0.5, scale: 1.2, spin: -0.3 }], [network, 9.7, { scale: 1.2 }],
      [chipTile, -2.3, { back: 1.5, scale: 0.45 }], [() => keycap('#c6f432'), 0, { back: 1.7, scale: 0.5, spin: 0.3 }], [chipTile, 2.3, { back: 1.5, scale: 0.45 }],
    ],
  },
  {
    // The four patterns on the cards, standing in a data centre
    zone: 'zone-systems', stars: 0.7,
    day: ['#8dbcf3', '#e9f0ff', '#b9c9ec', '#aabde6'], night: ['#0a1030', '#29337f', '#171e52', '#1d2560'],
    things: [
      ...range(3, (i) => [() => rack(i + 5), 10.0 + i * 0.85, { info: 'rack', back: 0.5 }]), ...range(3, (i) => [() => rack(i + 25), -11.7 + i * 0.85, { info: 'rack', back: 0.5 }]),
      [tenants, -7.9, { spin: 0.2 }], [conveyor, -4.2, { back: 0.35, scale: 0.8, spin: 0.1 }],
      [library, 4.4, { back: 0.35, scale: 0.85, spin: -0.1 }], [padlock, 7.6, { scale: 1.15, spin: -0.25 }],
      [() => rack(40), -1, { back: 1.8, scale: 0.4 }], [() => rack(41), 0, { back: 1.8, scale: 0.4 }], [() => rack(42), 1, { back: 1.8, scale: 0.4 }],
    ],
  },
  {
    // A bank's data pipelines in Mumbai, then a software office in Hyderabad
    zone: 'zone-experience', stars: 0.6,
    day: ['#8ccdf2', '#ffeaea', '#c4cbe4', '#b6bfdd'], night: ['#121a48', '#3f3a88', '#1f2558', '#262d66'],
    things: [
      [bank, -7.3, { info: 'gateway', scale: 1.2, spin: 0.25 }], [pipeline, -4.4, { back: 0.3, scale: 0.75 }], [gateway, -10.3, { back: 0.8, spin: 0.3 }],
      [charminar, 9.9, { back: 0.5, scale: 0.95, spin: -0.2 }], [papers, 5.0, { back: 0.2, scale: 0.8, spin: -0.2 }],
      ...range(3, (i) => [() => tower(0.95, 1.9 + ((i * 2) % 3) * 0.45, ['#5b66c4', '#7b6bd0', '#4a7fc9'][i], i + 3), 6.4 + i * 1.0, { info: 'charminar', back: 0.4 + (i % 2) * 0.5 }]),
      ...range(6, (i) => [() => tower(0.6, 0.5 + (i % 3) * 0.16, ['#5b66c4', '#7b6bd0'][i % 2], i + 80), -2.9 + i * 1.15, { back: 1.9 }]),
    ],
  },
  {
    // Projects that ship: a harbour with containers, a crane and a cargo ship
    zone: 'zone-projects', stars: 0.15,
    day: ['#74c4ef', '#e2f7f8', '#58b7dc', '#49a9d2'], night: ['#0b2a5e', '#1d6690', '#125080', '#175e90'],
    things: [
      [cargoShip, -7.6, { scale: 1.25, spin: 0.15 }], [cargoShip, 4.6, { back: 1.5, scale: 0.5, spin: -0.2 }],
      [containers, 9.3, { back: 0.3, scale: 1.05, spin: -0.1 }], [crane, 6.9, { back: 0.2, scale: 1.1 }],
      ...range(20, (i) => [wave, -10.5 + i * 1.1, { back: -0.7 + ((i * 5) % 7) * 0.4 }]),
    ],
  },
  {
    // Results that go up, and problems solved in code
    zone: 'zone-stats', stars: 0.5,
    day: ['#93dbca', '#f1fbdf', '#a5d78c', '#95cb7e'], night: ['#0d2b42', '#1c6560', '#164a41', '#1d5a4a'],
    things: [
      [() => growth(5, 2.6), 8.6, { scale: 1.15, spin: -0.2 }], [() => braces('#f7437a'), -8.8, { info: 'peak', scale: 1.4, spin: 0.25 }],
      [() => growth(4, 1.5), -5.7, { back: 0.7, scale: 0.8 }], [() => braces('#6b57d6'), 5.0, { info: 'peak', back: 0.8, scale: 0.8 }],
      [() => growth(5, 1.2), 0, { back: 1.7, scale: 0.55 }], ...range(4, (i) => [() => pine(0.6 + (i % 2) * 0.2, '#3b936b'), [-11, -3.4, 3.2, 11.2][i], { back: 1.2 }]),
    ],
  },
  {
    // The climb: degree, certificate, prize
    zone: 'zone-summit', stars: 0.8, aurora: 1,
    day: ['#94c1f3', '#f3f8ff', '#e3ebfb', '#d5e0f6'], night: ['#10204f', '#3f5a92', '#6d789f', '#7d88ae'],
    things: [
      [() => peak(3.1, 1), 9.6, { back: 1.4 }], [() => peak(2.8, 7), -9.6, { back: 1.4 }], [() => peak(1.0, 3), -1.6, { back: 2.2 }], [() => peak(0.8, 9), 1.6, { back: 2.2 }],
      [trophy, -6.2, { info: 'trophy', scale: 1.4, spin: 0.2 }], [mortarboard, -8.3, { info: 'nit', scale: 1.2 }],
      [certificate, 6.4, { info: 'flag', scale: 1.15, spin: -0.2 }], [medal, 8.6, { info: 'trophy', scale: 1.15, spin: -0.2 }], [() => flag('#f7437a', 1.3), 4.7, { back: 0.5 }],
      ...[[-4.7, 0.6], [10.6, 0.9], [-10.8, 0.9]].map(([x, h]) => [() => pine(h, '#3c6f7a', true), x, { back: 0.3 }]),
    ],
  },
  {
    // Letters on their way, and a garden before the home hill
    zone: 'zone-contact', stars: 0.1,
    day: ['#ffb8c4', '#fff2dc', '#a5d47f', '#94c86e'], night: ['#33276c', '#b0566a', '#3a6b47', '#457b4e'],
    things: [
      [postbox, 6.2, { scale: 1.35, spin: -0.2 }], [() => letter('#f7437a'), 7.8, { scale: 1.1, spin: -0.3 }], [() => paperPlane(2.3), 9.3, { scale: 1.3 }], [tree, 10.3, { back: 0.6, scale: 1.3 }],
      [() => letter('#6b57d6'), -6.6, { scale: 1.25, spin: 0.3 }], [() => paperPlane(2.6), -8.4, { scale: 1.2 }], [() => tree('#5fae5c'), -10.2, { back: 0.6, scale: 1.35 }], [() => letter('#3aa7f0'), -4.6, { back: 0.7, scale: 0.7, spin: -0.2 }],
      ...range(14, (i) => [() => flower(['#ff7fa8', '#fffaf2', '#b79cff'][i % 3]), -10.4 + i * 1.55, { back: -0.5 + (i % 3) * 0.25, scale: 0.9 }]),
    ],
  },
];
