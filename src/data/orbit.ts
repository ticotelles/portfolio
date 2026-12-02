import type { OrbitRing } from '@/types';

/** Composição orbital do Hero: cada anel gira em velocidade e sentido próprios. */
export const orbitRings: readonly OrbitRing[] = [
  {
    radius: 29,
    durationSeconds: 36,
    clockwise: true,
    nodes: [
      { techId: 'react', angle: 0 },
      { techId: 'typescript', angle: 120 },
      { techId: 'javascript', angle: 240 },
    ],
  },
  {
    radius: 39,
    durationSeconds: 54,
    clockwise: false,
    dashed: true,
    nodes: [
      { techId: 'csharp', angle: 60 },
      { techId: 'dotnet', angle: 180 },
      { techId: 'nodejs', angle: 300 },
    ],
  },
  {
    radius: 47,
    durationSeconds: 78,
    clockwise: true,
    nodes: [
      { techId: 'postgresql', angle: 30 },
      { techId: 'aws', angle: 210 },
    ],
  },
];
