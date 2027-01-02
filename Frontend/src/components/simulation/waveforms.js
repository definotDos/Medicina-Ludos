/* The moving traces on the bedside monitor, drawn the way a real one sweeps: left to right, with a gap. */
const BLOCKS_PER_SECOND = 34;
const GAP = 7;
const SAMPLES = 6;

const bump = (x, center, width, height) => height * Math.exp(-(((x - center) / width) ** 2));

/* Height (about -0.25 to 1) at a point in the heartbeat; beat runs from 0 to 1. */
const SHAPES = {
  ecg: (beat) =>
    bump(beat, 0.2, 0.045, 0.14) - bump(beat, 0.345, 0.016, 0.16) + bump(beat, 0.39, 0.02, 1)
    - bump(beat, 0.435, 0.018, 0.26) + bump(beat, 0.66, 0.07, 0.24),
  pleth: (beat) => bump(beat, 0.3, 0.14, 0.9) + bump(beat, 0.58, 0.13, 0.38),
};

export function createTrace(shape, rate, color, dim) {
  const wave = SHAPES[shape];

  return (ctx, width, height, seconds) => {
    ctx.clearRect(0, 0, width, height);
    // Starting one full sweep in means a still frame shows a complete trace.
    const now = seconds + width / BLOCKS_PER_SECOND;
    const head = Math.floor(now * BLOCKS_PER_SECOND) % width;
    const top = 2;
    const range = height - 5;

    const rowAt = (x) => {
      const behind = x <= head ? head - x : head + width - x;
      const time = Math.floor(now * BLOCKS_PER_SECOND - behind) / BLOCKS_PER_SECOND;
      // A spike can be narrower than one block, so keep the strongest of several samples.
      let level = 0;
      for (let i = 0; i < SAMPLES; i += 1) {
        const at = time + i / SAMPLES / BLOCKS_PER_SECOND;
        const sample = wave((((at * rate) / 60) % 1 + 1) % 1);
        if (Math.abs(sample) > Math.abs(level)) level = sample;
      }
      return Math.round(top + range * (1 - (level + 0.26) / 1.26));
    };

    let previous = null;
    for (let x = 0; x < width; x += 1) {
      const ahead = (x - head + width) % width;
      if (seconds > 0 && ahead > 0 && ahead <= GAP) {
        previous = null;
        continue;
      }
      const row = rowAt(x);
      const from = previous ?? row;
      const y = Math.min(from, row);
      const tall = Math.abs(from - row) + 1;
      ctx.fillStyle = dim;
      ctx.fillRect(x, y + 1, 1, tall);
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, tall);
      previous = row;
    }
    if (seconds > 0) {
      ctx.fillStyle = '#f5fbff';
      ctx.fillRect(head, rowAt(head) - 1, 2, 3);
    }
  };
}
