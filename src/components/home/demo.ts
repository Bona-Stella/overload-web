// Independent examples. Exercise targets use the catalogue's standard names.
export const gauge = { weeks: 2, threshold: 8 };

// Weekly snapshots of the official weight, not a list of change events.
export const approvals = [45, 50, 50, 55, 55, 60, 55, 60].map((kg, i) => ({
  time: Date.UTC(2026, 10, 2 + 7 * i), kg,
}));

export const bench = {
  name: '벤치 프레스', muscle: '대흉근 중부', kg: approvals.at(-1)!.kg, sets: 3, min: 8, max: 10,
};

export const routines = {
  PUSH: {
    name: '상체 푸시 + 러닝',
    weights: [
      bench,
      { name: '인클라인 프레스', muscle: '대흉근 상부', equipment: '덤벨', kg: 20, sets: 3, min: 10, max: 12 },
      { name: '숄더 프레스', muscle: '전면삼각근 · 측면삼각근', kg: 30, sets: 3, min: 8, max: 12 },
      { name: '트라이셉스 푸시다운', muscle: '상완삼두근 장두', kg: 25, sets: 3, min: 10, max: 15 },
    ],
    cardio: [{ name: '러닝머신 달리기', minutes: 20, km: 2.5 }],
  },
  PULL: {
    name: '등 + 이두',
    weights: [
      { name: '랫풀다운', muscle: '광배근', kg: 45, sets: 3, min: 8, max: 10 },
      { name: '시티드 로우', muscle: '광배근 · 중부승모근', kg: 40, sets: 3, min: 10, max: 12 },
      { name: '바이셉스 컬', muscle: '상완이두근', kg: 10, sets: 3, min: 10, max: 15 },
    ],
  },
  LEGS: {
    name: '하체',
    weights: [
      { name: '스쿼트', muscle: '대퇴사두근 · 대둔근', kg: 70, sets: 3, min: 8, max: 10 },
      { name: '레그 프레스', muscle: '대퇴사두근', kg: 100, sets: 3, min: 10, max: 12 },
      { name: '시티드 레그 컬', muscle: '햄스트링', kg: 30, sets: 3, min: 10, max: 15 },
    ],
  },
};

export const week = ['PUSH', 'PULL', 'LEGS', '휴식', 'PUSH', 'PULL', '휴식'] as const;
export const monday = new Date(approvals.at(-1)!.time);
const presets = [
  { name: '주 5일 PPL 루틴', plans: week },
  { name: '등 우선 3분할 루틴', plans: ['PULL', '휴식', 'PUSH', 'LEGS', '휴식', 'PUSH', 'PULL'] },
] as const;
export const weekdays = [...'월화수목금토일'];
export const schedules = [0, 1, 2].map(offset => {
  const index = offset % presets.length;
  const { name, plans } = presets[index];
  const days = plans.map((plan, i) => {
    const date = new Date(monday);
    date.setUTCDate(date.getUTCDate() + offset * 7 + i);
    return { plan, date: date.toISOString().slice(0, 10), day: date.getUTCDate() };
  });
  return { number: index + 1, name, days };
});

export const incline = routines.PUSH.weights[1];
export const totalExercises = routines.PUSH.weights.length + routines.PUSH.cardio.length;
export const workout = {
  kg: bench.kg, previous: [10, 9, 8], first: 10, reps: [8, 9, 10], rest: 90,
  third: [8, 9], elapsed: 135, setTime: 24,
};
// Plate-loaded bench press example from DL-40, DL-42 and DL-43.
export const lighter = { ...bench, kg: 50, sets: 2, min: 6, max: 8 };
export const repRange = (item: { min: number; max: number }) => item.min + '–' + item.max;
export const deload = [
  { label: '중량', unit: 'kg', before: bench.kg, after: lighter.kg },
  { label: '세트', unit: '세트', before: bench.sets, after: lighter.sets },
  { label: '반복', unit: '회', before: repRange(bench), after: repRange(lighter) },
];

export const clock = (seconds: number) => new Date(seconds * 1000).toISOString().slice(11, 19);

const weights = approvals.map(p => p.kg);
const floor = Math.floor(Math.min(...weights) / 10) * 10;
const ceiling = Math.max(floor + 10, Math.ceil(Math.max(...weights) / 10) * 10);
export const ticks = [floor, (floor + ceiling) / 2, ceiling];
export const chartY = (kg: number) => 142 - 124 * (kg - floor) / (ceiling - floor);
export const points = approvals.map(({ time, kg }, i) => {
  const previous = approvals[i - 1]?.kg;
  return {
    x: 35 + 248 * (time - approvals[0].time) / (approvals.at(-1)!.time - approvals[0].time),
    y: chartY(kg), kg, previous, delta: i === 0 ? null : kg - previous,
  };
});
