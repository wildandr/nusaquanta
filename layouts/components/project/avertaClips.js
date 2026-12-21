// Event boundaries match the annotated recordings, all encoded at 18 fps.
export const fps = 18;

export const clips = [
  {
    id: 'gate',
    name: 'Entry gate',
    rule: 'Hard hat check',
    events: [
      { frame: 0, label: 'Hard hat detected', people: 1 },
      { frame: 9, label: 'Check second worker', people: 2, alert: 'Hard hat not detected' },
    ],
  },
  {
    id: 'fire',
    name: 'Fire',
    rule: 'Fire detection',
    events: [
      { frame: 0, label: 'Test begins' },
      { frame: 60, label: 'Flame detected', alert: 'Visible flame detected' },
    ],
  },
  {
    id: 'smoke',
    name: 'Smoke',
    rule: 'Smoke detection',
    events: [
      { frame: 0, label: 'Smoke detected', alert: 'Smoke plume detected' },
    ],
  },
];
