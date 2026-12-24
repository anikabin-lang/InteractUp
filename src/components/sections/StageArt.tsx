import type { CSSProperties, ReactNode } from 'react'

/** Six small scenes drawn from InteractUp's logo: speech bubbles and a podium. All decorative. */

const c = {
  ink: 'var(--color-ink)',
  chalk: 'var(--color-chalk)',
  marigold: 'var(--color-marigold)',
  petal: 'var(--color-petal)',
  tangerine: 'var(--color-tangerine)',
  emerald: 'var(--color-emerald)',
  sky: 'var(--color-sky)',
}

/** The logo's bubble: three round corners and one pointed tail. */
const bubble = (x: number, y: number, w: number, h: number, tail: 'left' | 'right' = 'left') => {
  const r = Math.min(w, h) * 0.42
  const t = Math.min(w, h) * 0.05
  const [bl, br] = tail === 'left' ? [t, r] : [r, t]
  return `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - br}Q${x + w} ${y + h} ${x + w - br} ${y + h}H${x + bl}Q${x} ${y + h} ${x} ${y + h - bl}V${y + r}Q${x} ${y} ${x + r} ${y}Z`
}

/** One piece of a scene. `i` sets when it arrives, `depth` how far it follows the pointer. */
function Part({ i, depth = 0, from = 'pop', children }: { i: number; depth?: number; from?: 'pop' | 'rise' | 'drop'; children: ReactNode }) {
  return (
    <g className="art-depth" style={{ '--depth': depth } as CSSProperties}>
      <g className="art-part" data-from={from} style={{ '--i': i } as CSSProperties}>
        {children}
      </g>
    </g>
  )
}

function Voice({ x, y, w, h, fill, bars = 9 }: { x: number; y: number; w: number; h: number; fill: string; bars?: number }) {
  const step = w / bars
  return Array.from({ length: bars }, (_, k) => {
    const tall = h * (0.35 + 0.65 * Math.abs(Math.sin(k * 1.35 + 0.6)))
    return <rect key={k} className="art-bar" x={x + k * step + step * 0.22} y={y + (h - tall) / 2} width={step * 0.56} height={tall} rx={step * 0.28} fill={fill} style={{ '--k': k } as CSSProperties} />
  })
}

const Dots = ({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) =>
  [0, 1, 2].map((k) => <circle key={k} className="art-dot" cx={x + (k - 1) * r * 3} cy={y} r={r} fill={fill} style={{ '--k': k } as CSSProperties} />)

function Podium({ x, body, mark }: { x: number; body: string; mark: string }) {
  return (
    <>
      <path d={`M${x + 34} 390H${x + 176}L${x + 160} 530H${x + 50}Z`} fill={body} />
      <rect x={x} y={364} width={210} height={30} rx={9} fill={body} />
      <path d={bubble(x + 78, 424, 54, 42)} fill={mark} />
      <Dots x={x + 105} y={445} r={4} fill={body} />
      <path d={`M${x + 118} 366C${x + 118} 330 ${x + 96} 322 ${x + 88} 300`} fill="none" stroke={body} strokeWidth={9} strokeLinecap="round" />
      <g transform={`rotate(-24 ${x + 82} 276)`}>
        <rect x={x + 60} y={236} width={44} height={74} rx={22} fill={body} />
        <path d={`M${x + 62} 278h40`} stroke={mark} strokeWidth={6} />
      </g>
    </>
  )
}

const scenes: Record<string, ReactNode> = {
  Speak: (
    <>
      <Part i={0} from="rise" depth={4}>
        <Podium x={36} body={c.ink} mark={c.chalk} />
      </Part>
      <Part i={2} depth={12}>
        <path d={bubble(150, 40, 280, 190)} fill={c.chalk} />
        <Voice x={182} y={72} w={216} h={126} fill={c.ink} />
      </Part>
      <Part i={4} depth={20}>
        <path d={bubble(6, 116, 116, 82, 'right')} fill={c.marigold} />
        <Dots x={64} y={157} r={8} fill={c.ink} />
      </Part>
      <Part i={5} depth={26}>
        <path d={bubble(306, 262, 104, 72)} fill={c.petal} />
        <Dots x={358} y={298} r={7} fill={c.ink} />
      </Part>
    </>
  ),
  Skill: (
    <>
      {[
        [10, 404, c.ink],
        [118, 320, c.emerald],
        [226, 226, c.marigold],
        [334, 128, c.chalk],
      ].map(([x, y, fill], k) => (
        <Part key={k} i={k} from="rise" depth={3 + k * 2}>
          <path d={`M${x} 530V${(y as number) + 30}Q${x} ${y} ${(x as number) + 30} ${y}H${(x as number) + 66}Q${(x as number) + 96} ${y} ${(x as number) + 96} ${(y as number) + 30}V530Z`} fill={fill as string} />
        </Part>
      ))}
      <Part i={5} depth={18}>
        <g className="art-climb">
          <path d={bubble(12, 322, 92, 78)} fill={c.tangerine} />
          <Dots x={58} y={361} r={7} fill={c.ink} />
        </g>
      </Part>
    </>
  ),
  Show: (
    <>
      <Part i={0} from="rise" depth={6}>
        <g transform="rotate(-4 210 320)">
          <path d={bubble(40, 96, 300, 460)} fill={c.chalk} />
          <rect x={132} y={70} width={116} height={52} rx={16} fill={c.ink} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <path d={bubble(76, 168 + k * 84, 56, 52)} fill={c.marigold} />
              <path className="art-tick" d={`M90 ${194 + k * 84}l11 12 20-24`} pathLength={1} fill="none" stroke={c.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" style={{ '--k': k } as CSSProperties} />
              <rect x={154} y={178 + k * 84} width={[140, 104, 128, 88][k]} height={13} rx={6.5} fill={c.ink} />
              <rect x={154} y={200 + k * 84} width={[84, 122, 70, 110][k]} height={13} rx={6.5} fill={c.ink} opacity={0.25} />
            </g>
          ))}
        </g>
      </Part>
      <Part i={3} from="drop" depth={20}>
        <g transform="rotate(-45 366 150)">
          <path d={bubble(306, 90, 120, 120)} fill={c.ink} />
          <circle cx={366} cy={150} r={24} fill={c.petal} />
        </g>
      </Part>
      <Part i={5} depth={28}>
        <path d={bubble(322, 330, 108, 76, 'right')} fill={c.sky} />
        <Dots x={376} y={368} r={7} fill={c.ink} />
      </Part>
    </>
  ),
  Start: (
    <>
      <Part i={0} from="rise" depth={4}>
        <rect x={150} y={392} width={140} height={34} rx={14} fill={c.ink} />
        <rect x={162} y={436} width={116} height={34} rx={14} fill={c.ink} />
        <path d="M178 480h84v14q0 30-42 30t-42-30z" fill={c.ink} />
      </Part>
      <Part i={1} depth={10}>
        <path d={bubble(76, 96, 288, 286)} fill={c.chalk} />
        <path className="art-glow" d="M236 150L160 262h52l-14 82 82-116h-54z" fill={c.tangerine} strokeLinejoin="round" stroke={c.tangerine} strokeWidth={10} />
      </Part>
      <Part i={4} depth={18}>
        {[
          [220, 66, 220, 14],
          [92, 104, 54, 66],
          [348, 104, 386, 66],
          [48, 226, 0, 226],
          [392, 226, 440, 226],
        ].map(([x1, y1, x2, y2], k) => (
          <line key={k} className="art-ray" x1={x1} y1={y1} x2={x2} y2={y2} pathLength={1} stroke={c.ink} strokeWidth={14} strokeLinecap="round" style={{ '--k': k } as CSSProperties} />
        ))}
      </Part>
      <Part i={5} depth={28}>
        <path d={bubble(326, 330, 108, 78, 'left')} fill={c.emerald} />
        <Dots x={380} y={369} r={7} fill={c.chalk} />
      </Part>
    </>
  ),
  Link: (
    <>
      <Part i={0} depth={3}>
        <circle className="art-ring" cx={220} cy={280} r={158} fill="none" stroke={c.ink} strokeWidth={5} strokeDasharray="2 18" strokeLinecap="round" />
      </Part>
      <Part i={1} depth={14}>
        <path d={bubble(148, 218, 144, 124)} fill={c.ink} />
        <Dots x={220} y={280} r={10} fill={c.chalk} />
      </Part>
      {[c.petal, c.chalk, c.marigold, c.emerald, c.tangerine, c.chalk].map((fill, k) => {
        const a = (k * 60 - 90) * (Math.PI / 180)
        const x = 220 + Math.cos(a) * 158
        const y = 280 + Math.sin(a) * 158
        return (
          <Part key={k} i={2 + k * 0.7} depth={8 + (k % 3) * 7}>
            <path d={bubble(x - 50, y - 41, 100, 82, x > 230 ? 'left' : 'right')} fill={fill} />
            <Dots x={x} y={y} r={7} fill={fill === c.emerald ? c.chalk : c.ink} />
          </Part>
        )
      })}
    </>
  ),
  Interact: (
    <>
      <Part i={0} from="rise" depth={4}>
        <Podium x={116} body={c.chalk} mark={c.ink} />
      </Part>
      <Part i={2} depth={10}>
        <path d={bubble(206, 34, 220, 156)} fill={c.marigold} />
        <Voice x={232} y={62} w={168} h={100} fill={c.ink} bars={7} />
      </Part>
      <Part i={3} depth={16}>
        <path d={bubble(20, 60, 156, 126, 'right')} fill={c.petal} />
        <path className="art-tick" d="M66 122l24 26 42-50" pathLength={1} fill="none" stroke={c.ink} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      </Part>
      <Part i={4} depth={22}>
        <path d={bubble(314, 214, 122, 104)} fill={c.tangerine} />
        <path d="M382 230l-32 42h22l-6 30 34-44h-22z" fill={c.ink} />
      </Part>
      <Part i={5} depth={18}>
        <path d={bubble(0, 214, 132, 100, 'right')} fill={c.sky} />
        <Dots x={66} y={264} r={9} fill={c.ink} />
      </Part>
      <Part i={6} depth={30}>
        <path d={bubble(352, 344, 88, 70)} fill={c.emerald} />
        <Dots x={396} y={379} r={6} fill={c.chalk} />
      </Part>
      <Part i={6.5} depth={30}>
        <path d={bubble(6, 344, 88, 70, 'right')} fill={c.chalk} />
        <Dots x={50} y={379} r={6} fill={c.ink} />
      </Part>
    </>
  ),
}

export function StageArt({ verb, state }: { verb: string; state: string }) {
  return (
    <svg className="art" data-state={state} viewBox="0 0 440 530" aria-hidden="true">
      {scenes[verb]}
    </svg>
  )
}
