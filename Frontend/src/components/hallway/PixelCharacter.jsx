import { SPRITE_WIDTH } from './sprites.js';

function Pixels({ rects }) {
  return rects.map((rect) => <rect key={`${rect.x}-${rect.y}`} height="1" {...rect} />);
}

/* One character with a name above it. hallway.css swaps the two leg poses to make it walk. */
export default function PixelCharacter({ sprite, x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <text className="hallway-name" x={SPRITE_WIDTH / 2} y="-1.5">{sprite.name}</text>
      <g className="hallway-body"><Pixels rects={sprite.body} /></g>
      <g className="hallway-step-wide"><Pixels rects={sprite.stepWide} /></g>
      <g className="hallway-step-closed"><Pixels rects={sprite.stepClosed} /></g>
    </g>
  );
}
