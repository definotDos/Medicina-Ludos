import PixelCharacter from './PixelCharacter.jsx';
import { SPRITE_WIDTH, sprites, toRects } from './sprites.js';

/*
 * Hospital hallway, 128 x 48 pixels, with everyone from characters.js.
 *   leave:  they walk out through the EXIT door on the right (logout).
 *   arrive: they come in through the ENTER door on the left (login).
 * Colors come from the .px-* classes in styles/hallway.css (light and dark mode).
 */
const GAP = 2; // pixels between characters; six of them just fit beside the door
const SPRITE_Y = 24; // top of the sprites, so the shoes land on the floor

const EXIT_SIGN = [
  'www.w.w.www.www',
  'w...w.w..w...w.',
  'ww...w...w...w.',
  'w...w.w..w...w.',
  'www.w.w.www..w.',
];
const ENTER_SIGN = [
  'www.w..w.www.www.ww.',
  'w...ww.w..w..w...w.w',
  'ww..w.ww..w..ww..ww.',
  'w...w..w..w..w...w.w',
  'www.w..w..w..www.w.w',
];

/* x positions. `walkArea` ends at the far door post, so people vanish through the door. */
const SCENES = {
  leave: { door: 99, sign: EXIT_SIGN, window: 10, firstAid: 55, people: 2, walkArea: { x: 0, width: 119 } },
  arrive: { door: 6, sign: ENTER_SIGN, window: 43, firstAid: 88, people: 32, walkArea: { x: 9, width: 119 } },
};

function Door({ x, sign }) {
  const signWidth = sign[0].length + 4;
  return (
    <g transform={`translate(${x} 0)`}>
      <rect className="px-frame" y="13" width="23" height="28" />
      <rect className="px-doorway" x="3" y="16" width="17" height="25" />
      <g transform={`translate(${Math.floor((23 - signWidth) / 2)} 3)`}>
        <rect fill="#17827c" width={signWidth} height="8" />
        <g transform="translate(2 2)">
          {toRects(sign, { w: '#f7fffd' }).map((rect) => <rect key={`${rect.x}-${rect.y}`} height="1" {...rect} />)}
        </g>
      </g>
    </g>
  );
}

function Window({ x }) {
  return (
    <g transform={`translate(${x} 1)`}>
      <rect className="px-frame" width="22" height="15" />
      <rect className="px-sky" x="1" y="1" width="20" height="13" />
      <path className="px-star" d="M4 4h1v1h-1zM8 9h1v1h-1zM18 10h1v1h-1zM14 3h3v1h1v3h-1v1h-3v-1h-1v-3h1z" />
      <path className="px-frame" d="M10 1h1v13h-1z" />
    </g>
  );
}

function FirstAidSign({ x }) {
  return (
    <g transform={`translate(${x} 2)`}>
      <rect className="px-frame" width="13" height="13" />
      <rect fill="#f7fffd" x="1" y="1" width="11" height="11" />
      <path fill="#ef4136" d="M5 3h3v2h2v3h-2v2h-3v-2h-2v-3h2z" />
    </g>
  );
}

export default function HallwayScene({ direction }) {
  const scene = SCENES[direction];
  const clipId = `hallway-walk-area-${direction}`;

  return (
    <svg className="hallway-scene" viewBox="0 0 128 48" shapeRendering="crispEdges" aria-hidden="true">
      <defs>
        <clipPath id={clipId}><rect height="48" {...scene.walkArea} /></clipPath>
      </defs>

      {/* Wall and floor */}
      <rect className="px-wall" width="128" height="48" />
      <rect className="px-rail" y="26" width="128" height="2" />
      <rect className="px-trim" y="38" width="128" height="1" />
      <rect className="px-floor" y="39" width="128" height="9" />
      <path className="px-tile" d="M10 41h12v1H10zM42 44h16v1H42zM74 41h10v1H74zM98 45h14v1H98z" />

      <Window x={scene.window} />
      <FirstAidSign x={scene.firstAid} />
      <Door x={scene.door} sign={scene.sign} />

      <g clipPath={`url(#${clipId})`}>
        <g className="hallway-walkers">
          {sprites.map((sprite, index) => (
            <PixelCharacter
              key={sprite.name}
              sprite={sprite}
              x={scene.people + index * (SPRITE_WIDTH + GAP)}
              y={SPRITE_Y}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
