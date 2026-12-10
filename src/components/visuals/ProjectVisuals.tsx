import type { VisualKey } from '../../data/profile'

/**
 * Hand-drawn SVG illustrations for each project (no stock photos, no invented figures).
 * To use a real photo instead, set `image` on the project in src/data/profile.ts.
 */

const NAVY = '#10243A'
const DEEP = '#173B62'
const CORP = '#3478B9'
const ICE = '#EAF2F8'
const ACCENT = '#F2A23A'

function LastMile() {
  // A city block grid (physical layer) mirrored by a wireframe "digital twin" layer above it.
  const nodes = [
    [70, 250], [150, 210], [230, 250], [310, 200], [390, 240], [470, 205], [540, 250],
  ]
  return (
    <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid meet" className="h-full w-full" role="img" aria-label="Minh họa mạng lưới giao hàng đô thị và lớp Digital Twin">
      <rect width="600" height="340" fill={NAVY} />
      <g stroke={ICE} strokeOpacity=".07">
        {Array.from({ length: 16 }, (_, i) => <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="340" />)}
        {Array.from({ length: 9 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 40} x2="600" y2={i * 40} />)}
      </g>
      {/* city blocks */}
      <g fill={DEEP}>
        {[[40, 270, 70, 44], [130, 262, 60, 52], [210, 276, 80, 38], [310, 258, 56, 56], [386, 270, 74, 44], [480, 262, 84, 52]].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="4" />
        ))}
      </g>
      {/* twin layer */}
      <g transform="translate(0,-140)" opacity=".9">
        <polyline points={nodes.map((n) => n.join(',')).join(' ')} fill="none" stroke={CORP} strokeWidth="1.5" strokeDasharray="3 5" />
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="none" stroke={ICE} strokeOpacity=".6" />)}
      </g>
      {/* links between layers */}
      <g stroke={ICE} strokeOpacity=".14">
        {nodes.map(([x, y], i) => <line key={i} x1={x} y1={y - 140} x2={x} y2={y} />)}
      </g>
      {/* delivery route */}
      <polyline className="route-anim" points={nodes.map((n) => n.join(',')).join(' ')} fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 0 ? 9 : 6} fill={i === 0 ? ACCENT : NAVY} stroke={i === 0 ? ACCENT : ICE} strokeWidth="2" />
        </g>
      ))}
      <circle className="pulse" cx="540" cy="250" r="14" fill="none" stroke={ACCENT} strokeWidth="1.5" />
      <text x="24" y="36" fill={ICE} fillOpacity=".55" fontFamily="Inter, sans-serif" fontSize="12">Digital twin layer</text>
      <text x="24" y="326" fill={ICE} fillOpacity=".55" fontFamily="Inter, sans-serif" fontSize="12">Urban last-mile network</text>
    </svg>
  )
}

function Analytics() {
  // Abstract dashboard. Shapes only — deliberately no values, so nothing reads as a real result.
  const bars = [46, 70, 58, 88, 64, 96, 78]
  return (
    <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Minh họa dashboard phân tích dữ liệu">
      <rect width="600" height="340" fill={ICE} />
      <rect x="28" y="28" width="544" height="284" rx="14" fill="#fff" stroke={DEEP} strokeOpacity=".08" />
      <rect x="28" y="28" width="120" height="284" rx="14" fill={NAVY} />
      <rect x="128" y="28" width="20" height="284" fill={NAVY} />
      {[70, 100, 130, 160].map((y, i) => (
        <rect key={y} x="48" y={y} width={i === 0 ? 80 : 64} height="8" rx="4" fill={i === 0 ? ACCENT : ICE} fillOpacity={i === 0 ? 1 : 0.25} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={172 + i * 132} y="52" width="118" height="58" rx="10" fill={ICE} />
          <rect x={186 + i * 132} y="68" width="46" height="7" rx="3.5" fill={DEEP} fillOpacity=".35" />
          <rect x={186 + i * 132} y="84" width="74" height="12" rx="6" fill={i === 1 ? ACCENT : CORP} />
        </g>
      ))}
      <g transform="translate(172,132)">
        <line x1="0" y1="150" x2="250" y2="150" stroke={DEEP} strokeOpacity=".15" />
        {bars.map((h, i) => (
          <rect key={i} x={10 + i * 34} y={150 - h * 1.3} width="20" height={h * 1.3} rx="4" fill={i === 5 ? ACCENT : CORP} fillOpacity={i === 5 ? 1 : 0.75} />
        ))}
      </g>
      <g transform="translate(444,132)">
        <rect width="104" height="156" rx="10" fill={ICE} />
        <circle cx="52" cy="62" r="32" fill="none" stroke={DEEP} strokeOpacity=".12" strokeWidth="12" />
        <circle cx="52" cy="62" r="32" fill="none" stroke={CORP} strokeWidth="12" strokeDasharray="130 201" transform="rotate(-90 52 62)" />
        <circle cx="52" cy="62" r="32" fill="none" stroke={ACCENT} strokeWidth="12" strokeDasharray="40 201" strokeDashoffset="-130" transform="rotate(-90 52 62)" />
        {[112, 126, 140].map((y) => <rect key={y} x="18" y={y} width="68" height="6" rx="3" fill={DEEP} fillOpacity=".2" />)}
      </g>
    </svg>
  )
}

function Leadership() {
  // Team coordination: a small Gantt plan with linked people.
  const rows = [
    { x: 40, w: 150 }, { x: 120, w: 170 }, { x: 230, w: 120 }, { x: 300, w: 180 }, { x: 420, w: 120 },
  ]
  return (
    <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Minh họa kế hoạch hoạt động và điều phối đội nhóm">
      <rect width="600" height="340" fill={DEEP} />
      <g stroke={ICE} strokeOpacity=".08">
        {Array.from({ length: 11 }, (_, i) => <line key={i} x1={40 + i * 52} y1="40" x2={40 + i * 52} y2="300" />)}
      </g>
      {rows.map((r, i) => (
        <g key={i}>
          <circle cx="24" cy={70 + i * 50} r="0" />
          <rect x={r.x} y={58 + i * 50} width={r.w} height="24" rx="12" fill={i === 3 ? ACCENT : CORP} fillOpacity={i === 3 ? 1 : 0.85} />
          <circle cx={r.x + 14} cy={70 + i * 50} r="6" fill="#fff" fillOpacity=".9" />
          {i < rows.length - 1 && (
            <path d={`M${r.x + r.w} ${70 + i * 50} C ${r.x + r.w + 24} ${70 + i * 50}, ${rows[i + 1].x - 24} ${120 + i * 50}, ${rows[i + 1].x} ${120 + i * 50}`} fill="none" stroke={ICE} strokeOpacity=".35" strokeWidth="1.5" />
          )}
        </g>
      ))}
      <line x1="372" y1="40" x2="372" y2="300" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="372" cy="40" r="5" fill={ACCENT} />
    </svg>
  )
}

function Photo() {
  // Contact sheet + aperture: planning → shooting → editing → delivery.
  return (
    <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Minh họa quy trình chụp ảnh và bàn giao">
      <rect width="600" height="340" fill={NAVY} />
      <g transform="translate(36,44)">
        {Array.from({ length: 6 }, (_, i) => {
          const col = i % 3
          const row = Math.floor(i / 3)
          return (
            <g key={i} transform={`translate(${col * 104},${row * 132})`}>
              <rect width="92" height="118" rx="6" fill={i === 4 ? CORP : DEEP} />
              <rect x="8" y="8" width="76" height="80" rx="3" fill={NAVY} fillOpacity=".55" />
              <circle cx="46" cy="40" r="12" fill={ICE} fillOpacity={i === 4 ? 0.9 : 0.25} />
              <path d="M8 88 L34 60 L54 78 L68 66 L84 82 L84 88 Z" fill={ICE} fillOpacity={i === 4 ? 0.7 : 0.18} />
              {i === 4 && <rect x="-4" y="-4" width="100" height="126" rx="9" fill="none" stroke={ACCENT} strokeWidth="2.5" />}
            </g>
          )
        })}
      </g>
      <g transform="translate(470,170)">
        <circle r="92" fill={DEEP} />
        <circle r="70" fill="none" stroke={ICE} strokeOpacity=".2" strokeWidth="2" />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d="M0 -64 L 34 -20 L 0 0 Z" fill={i % 2 ? CORP : '#22517f'} transform={`rotate(${i * 60})`} />
        ))}
        <circle r="18" fill={NAVY} />
        <circle r="6" fill={ACCENT} />
      </g>
    </svg>
  )
}

export function ProjectVisual({ kind }: { kind: VisualKey }) {
  switch (kind) {
    case 'lastmile':
      return <LastMile />
    case 'analytics':
      return <Analytics />
    case 'leadership':
      return <Leadership />
    case 'photo':
      return <Photo />
  }
}

/** Hero backdrop: a stylised production line → warehouse → route, drawn as a thin blueprint. */
export function OperationsLine() {
  return (
    <svg viewBox="0 0 1200 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <g stroke={ICE} strokeOpacity=".16" fill="none" strokeWidth="1.2">
        <line x1="0" y1="118" x2="1200" y2="118" />
        {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={20 + i * 50} cy="126" r="6" />)}
        {[80, 260, 440].map((x) => (
          <g key={x}>
            <rect x={x} y="84" width="54" height="34" rx="3" />
            <line x1={x + 27} y1="40" x2={x + 27} y2="84" />
            <rect x={x + 12} y="30" width="30" height="12" />
          </g>
        ))}
        <path d="M640 118 V60 L700 34 L760 60 V118" />
        <rect x="672" y="78" width="56" height="40" />
        <line x1="672" y1="92" x2="728" y2="92" />
        <line x1="672" y1="106" x2="728" y2="106" />
      </g>
      <path className="route-anim" d="M780 100 C 880 100, 900 40, 1000 46 S 1120 96, 1200 70" fill="none" stroke={ACCENT} strokeOpacity=".7" strokeWidth="2" />
      {[[120, 98], [300, 98], [480, 98]].map(([x, y], i) => (
        <rect key={i} className="pulse" x={x - 6} y={y} width="12" height="10" rx="2" fill={ACCENT} fillOpacity=".7" style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
    </svg>
  )
}
