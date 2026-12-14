'use client';

import { useState } from 'react';

interface MarketLocation {
  id: string;
  name: string;
  region: string;
  lon: number;
  lat: number;
  labelDx: number;
  labelDy: number;
  anchor: 'start' | 'middle' | 'end';
  isHub?: boolean;
}

const SVG_W = 720;
const SVG_H = 340;
const PAD_X = 20;
const PAD_Y = 24;

function project(lon: number, lat: number): { x: number; y: number } {
  const x = PAD_X + ((lon + 168) / 348) * (SVG_W - PAD_X * 2);
  const y = PAD_Y + ((78 - lat) / 134) * (SVG_H - PAD_Y * 2);
  return { x, y };
}

function polygonToPath(coords: [number, number][]): string {
  return (
    coords
      .map(([lon, lat], i) => {
        const { x, y } = project(lon, lat);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ') + ' Z'
  );
}

// Simplified Natural-Earth-style landmass polygons in [lon, lat]
const LANDMASSES: { id: string; coords: [number, number][] }[] = [
  {
    id: 'north-america',
    coords: [
      [-166, 65], [-162, 70], [-141, 70], [-130, 69], [-115, 68], [-95, 68],
      [-82, 65], [-78, 62], [-64, 60], [-56, 52], [-60, 46], [-67, 45],
      [-70, 42], [-75, 38], [-81, 31], [-80, 25], [-82, 25], [-84, 30],
      [-90, 29], [-97, 26], [-97, 20], [-90, 21], [-87, 21], [-88, 16],
      [-83, 15], [-83, 10], [-78, 8], [-80, 7], [-85, 10], [-92, 15],
      [-105, 19], [-110, 24], [-114, 31], [-117, 32], [-121, 35], [-124, 41],
      [-124, 48], [-131, 54], [-140, 60], [-152, 59], [-162, 55], [-166, 60],
    ],
  },
  {
    id: 'greenland',
    coords: [
      [-52, 60], [-42, 60], [-34, 68], [-20, 74], [-24, 78], [-44, 78],
      [-60, 76], [-56, 68],
    ],
  },
  {
    id: 'cuba',
    coords: [[-85, 22], [-79, 23], [-74, 20], [-78, 20], [-83, 21]],
  },
  {
    id: 'south-america',
    coords: [
      [-78, 9], [-72, 11], [-62, 10], [-52, 5], [-49, 0], [-35, -6],
      [-38, -14], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42],
      [-67, -50], [-69, -55], [-73, -53], [-74, -44], [-71, -30], [-70, -18],
      [-81, -5], [-79, 2],
    ],
  },
  {
    id: 'iceland',
    coords: [[-24, 65], [-14, 66], [-14, 64], [-23, 64]],
  },
  {
    id: 'uk-ireland',
    coords: [
      [-6, 58], [-2, 58], [1, 52], [-5, 50], [-6, 54],
    ],
  },
  {
    id: 'europe-asia',
    coords: [
      // Iberia & Western Europe
      [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [9, 57],
      // Scandinavia
      [5, 61], [11, 65], [18, 69], [28, 71], [32, 69],
      // Northern Russia & Siberia
      [42, 67], [58, 69], [72, 72], [90, 74], [112, 73], [135, 72],
      [162, 69], [178, 66], [170, 60], [160, 56], [156, 51],
      // East Asia coast
      [142, 54], [135, 44], [129, 35], [126, 37], [124, 40], [120, 39],
      [122, 31], [119, 25], [114, 22], [108, 21],
      // Southeast Asia & Malay Peninsula
      [109, 12], [105, 9], [101, 13], [100, 9], [103, 2], [104, 1],
      [101, 3], [99, 8], [97, 16], [94, 16], [91, 22],
      // India & South Asia
      [88, 22], [85, 20], [80, 14], [77, 8], [73, 19], [69, 23], [66, 25],
      // Middle East & Arabian Peninsula
      [57, 26], [51, 26], [56, 23], [59, 22], [53, 16], [44, 13],
      [39, 21], [35, 29], [36, 36], [27, 37], [26, 41],
      // Mediterranean & Southern Europe
      [23, 37], [19, 40], [16, 44], [13, 45], [16, 40], [12, 42],
      [8, 44], [3, 43], [0, 38], [-5, 36],
    ],
  },
  {
    id: 'africa',
    coords: [
      [-6, 35], [10, 37], [15, 32], [25, 32], [33, 31], [38, 22],
      [43, 12], [51, 12], [49, 4], [41, -2], [40, -11], [35, -20],
      [32, -26], [28, -33], [19, -35], [15, -26], [12, -16], [12, -6],
      [9, 4], [2, 6], [-8, 5], [-16, 12], [-17, 15], [-16, 21], [-10, 30],
    ],
  },
  {
    id: 'madagascar',
    coords: [[49, -12], [50, -16], [47, -25], [44, -24], [45, -17]],
  },
  {
    id: 'sri-lanka',
    coords: [[80, 9.8], [81.8, 7.5], [80.5, 6], [79.8, 7.8]],
  },
  {
    id: 'japan',
    coords: [
      [141, 45], [145, 43], [141, 38], [139, 35], [131, 31],
      [130, 34], [136, 37], [140, 41],
    ],
  },
  {
    id: 'taiwan',
    coords: [[121.5, 25], [121.8, 22.5], [120.5, 22], [120.3, 24.5]],
  },
  {
    id: 'philippines',
    coords: [
      [120, 18], [122.5, 18], [124, 13], [126, 7], [123, 6],
      [122, 11], [120, 14],
    ],
  },
  {
    id: 'sumatra',
    coords: [
      [95.3, 5.5], [99, 3], [103, 0], [105.8, -5.8], [103.5, -5.5],
      [100, -1], [96.5, 3],
    ],
  },
  {
    id: 'java',
    coords: [
      [105.5, -6.1], [109, -6.7], [114.4, -7.8], [114, -8.7],
      [108.5, -7.8], [105.8, -6.9],
    ],
  },
  {
    id: 'kalimantan',
    coords: [
      [109, 1.5], [115, 5], [118.5, 5.5], [118, 1], [116, -3.5],
      [111, -3.2], [109, -1],
    ],
  },
  {
    id: 'sulawesi',
    coords: [
      [119, 1], [125, 1.5], [122.5, -1], [122.5, -5], [120, -5], [119, -2],
    ],
  },
  {
    id: 'papua',
    coords: [
      [131, -1.5], [138, -2], [146, -6], [150, -10], [144, -9],
      [138, -8], [134, -4],
    ],
  },
  {
    id: 'australia',
    coords: [
      [114, -22], [122, -18], [130, -12], [136, -12], [136, -15],
      [141, -16], [142, -11], [146, -18], [153, -27], [150, -37],
      [141, -38], [136, -35], [131, -32], [122, -34], [115, -34], [113, -27],
    ],
  },
  {
    id: 'tasmania',
    coords: [[145, -41], [148, -41], [147, -43.5], [145.5, -43]],
  },
  {
    id: 'new-zealand-north',
    coords: [[173, -35], [178, -37.5], [175.5, -41.3], [174, -39]],
  },
  {
    id: 'new-zealand-south',
    coords: [[172, -41], [174, -42], [169, -46.5], [167, -45.5]],
  },
];

const LAND_PATHS = LANDMASSES.map((m) => ({
  id: m.id,
  d: polygonToPath(m.coords),
}));

const MARKETS: MarketLocation[] = [
  {
    id: 'indonesia',
    name: 'Indonesia',
    region: 'Home Studio',
    lon: 107.5,
    lat: -6.8,
    labelDx: -10,
    labelDy: 16,
    anchor: 'end',
    isHub: true,
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    region: 'Southeast Asia',
    lon: 102.0,
    lat: 3.5,
    labelDx: 10,
    labelDy: -10,
    anchor: 'start',
  },
  {
    id: 'australia',
    name: 'Australia',
    region: 'Oceania',
    lon: 134.5,
    lat: -25.0,
    labelDx: 0,
    labelDy: 18,
    anchor: 'middle',
  },
  {
    id: 'india',
    name: 'India',
    region: 'South Asia',
    lon: 79.0,
    lat: 21.0,
    labelDx: -10,
    labelDy: -8,
    anchor: 'end',
  },
  {
    id: 'usa',
    name: 'USA',
    region: 'North America',
    lon: -98.5,
    lat: 39.8,
    labelDx: 0,
    labelDy: -13,
    anchor: 'middle',
  },
];

function buildArcPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  curveLift = 36
): string {
  const mx = (from.x + to.x) / 2;
  const my = Math.min(from.y, to.y) - curveLift;
  return `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}

export default function GlobalMap() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const projectedMarkets = MARKETS.map((m) => ({
    ...m,
    ...project(m.lon, m.lat),
  }));

  const hub = projectedMarkets.find((m) => m.isHub) ?? projectedMarkets[0];

  return (
    <div className="global-map-card fade-up delay-200">
      <div className="global-map-header">
        <span className="global-map-eyebrow">Global Presence</span>
        <span className="global-map-count">5 Countries</span>
      </div>

      <div className="global-map-canvas">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="global-map-svg"
          role="img"
          aria-label="World map highlighting clients served in Indonesia, Malaysia, Australia, India, and USA"
        >
          {/* Filled World Continents */}
          <g className="global-map-land" aria-hidden="true">
            {LAND_PATHS.map((land) => (
              <path key={land.id} d={land.d} />
            ))}
          </g>

          {/* Subtle Connection Arcs from Indonesia */}
          <g className="global-map-arcs" aria-hidden="true">
            {projectedMarkets
              .filter((m) => !m.isHub)
              .map((market) => {
                const isHighlighted = activeId === market.id || activeId === hub.id;
                const dist = Math.hypot(market.x - hub.x, market.y - hub.y);
                const lift = Math.min(82, Math.max(22, dist * 0.22));
                return (
                  <path
                    key={`arc-${market.id}`}
                    d={buildArcPath(hub, market, lift)}
                    className={`global-map-arc ${isHighlighted ? 'is-active' : ''}`}
                  />
                );
              })}
          </g>

          {/* Market Pins */}
          <g className="global-map-pins">
            {projectedMarkets.map((market) => {
              const isActive = activeId === market.id;
              const isDimmed = activeId !== null && !isActive;

              return (
                <g
                  key={market.id}
                  className={`global-map-pin ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                  onMouseEnter={() => setActiveId(market.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onClick={() => setActiveId(isActive ? null : market.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${market.name} — ${market.region}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(isActive ? null : market.id);
                    }
                  }}
                >
                  {/* Invisible larger hit target */}
                  <circle cx={market.x} cy={market.y} r={14} fill="transparent" />

                  {/* Outer ring */}
                  <circle
                    cx={market.x}
                    cy={market.y}
                    r={isActive ? 10 : 7}
                    className="global-map-pin-ring"
                  />

                  {/* Core dot */}
                  <circle
                    cx={market.x}
                    cy={market.y}
                    r={isActive ? 4.5 : 3.5}
                    className="global-map-pin-core"
                  />

                  {/* Label */}
                  <text
                    x={market.x + market.labelDx}
                    y={market.y + market.labelDy}
                    textAnchor={market.anchor}
                    className="global-map-pin-label"
                  >
                    {market.name}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Interactive Country List */}
      <div className="global-map-pills">
        {MARKETS.map((market) => {
          const isActive = activeId === market.id;
          return (
            <button
              key={market.id}
              type="button"
              className={`global-map-pill ${isActive ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveId(market.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => setActiveId(isActive ? null : market.id)}
            >
              <span className="global-map-pill-dot" aria-hidden="true" />
              <span>{market.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
