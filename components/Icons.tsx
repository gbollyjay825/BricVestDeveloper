import React from 'react';
import Svg, { Path, Circle, Rect, Polyline } from 'react-native-svg';

type Props = { size?: number; color?: string; stroke?: number };

const base = (size = 22, color = '#0B0B12', stroke = 1.7) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  stroke: color,
  strokeWidth: stroke,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export const Icons = {
  home: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M3 11l9-8 9 8" />
      <Path d="M5 10v10h14V10" />
    </Svg>
  ),
  chart: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </Svg>
  ),
  building: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Rect x="4" y="3" width="16" height="18" />
      <Path d="M9 8h2M13 8h2M9 12h2M13 12h2M9 16h2M13 16h2M10 21v-3h4v3" />
    </Svg>
  ),
  coin: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M9 9h5a2 2 0 010 4H9h5a2 2 0 010 4H9M12 7v10" />
    </Svg>
  ),
  user: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Circle cx="12" cy="8" r="4" />
      <Path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
    </Svg>
  ),
  bell: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8" />
      <Path d="M10.3 21a2 2 0 003.4 0" />
    </Svg>
  ),
  check: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M4 12l5 5L20 6" />
    </Svg>
  ),
  x: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  ),
  chevR: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M9 6l6 6-6 6" />
    </Svg>
  ),
  chevD: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M6 9l6 6 6-6" />
    </Svg>
  ),
  chevL: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M15 6l-6 6 6 6" />
    </Svg>
  ),
  plus: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M12 5v14M5 12h14" />
    </Svg>
  ),
  upload: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M12 16V4M5 11l7-7 7 7M4 20h16" />
    </Svg>
  ),
  download: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3a1 1 0 001 1h14a1 1 0 001-1v-3" />
    </Svg>
  ),
  doc: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z" />
      <Path d="M14 3v6h6" />
    </Svg>
  ),
  shield: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" />
    </Svg>
  ),
  bolt: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M13 2L4 14h7l-1 8 9-12h-7z" />
    </Svg>
  ),
  camera: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M4 8h3l2-3h6l2 3h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z" />
      <Circle cx="12" cy="13" r="4" />
    </Svg>
  ),
  globe: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </Svg>
  ),
  warning: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M12 3l10 18H2L12 3z" />
      <Path d="M12 10v5M12 18v.5" />
    </Svg>
  ),
  filter: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M3 5h18M6 12h12M10 19h4" />
    </Svg>
  ),
  calendar: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Rect x="3" y="5" width="18" height="16" rx="2" />
      <Path d="M3 10h18M8 3v4M16 3v4" />
    </Svg>
  ),
  help: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M9.5 9a2.5 2.5 0 015 0c0 1.5-2.5 2-2.5 4" />
      <Circle cx="12" cy="17" r="0.5" fill={color || '#0B0B12'} />
    </Svg>
  ),
  chat: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Path d="M21 12a8 8 0 01-8 8 8 8 0 01-3.6-.9L3 21l1.9-6.4A8 8 0 1121 12z" />
    </Svg>
  ),
  face: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Rect x="4" y="4" width="16" height="16" rx="4" />
      <Circle cx="9" cy="10" r="1" fill={color || '#0B0B12'} />
      <Circle cx="15" cy="10" r="1" fill={color || '#0B0B12'} />
      <Path d="M9 15c1 1 2 1.5 3 1.5s2-.5 3-1.5" />
    </Svg>
  ),
  lock: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Rect x="4" y="11" width="16" height="10" rx="2" />
      <Path d="M8 11V7a4 4 0 018 0v4" />
    </Svg>
  ),
  more: ({ size, color, stroke }: Props) => (
    <Svg {...base(size, color, stroke)}>
      <Circle cx="5" cy="12" r="1.5" fill={color || '#0B0B12'} />
      <Circle cx="12" cy="12" r="1.5" fill={color || '#0B0B12'} />
      <Circle cx="19" cy="12" r="1.5" fill={color || '#0B0B12'} />
    </Svg>
  ),
};

export type IconName = keyof typeof Icons;
