'use client';
import { useEffect, useRef, useState } from 'react';

const H = 230, TOP = 12, BASE = 26, STEPS = [1, 2, 2.5, 5, 10];
// Four or fewer round steps for the scale on the left.
function scale(max) {
  const rough = Math.max(max, 4) / 4, ten = 10 ** Math.floor(Math.log10(rough)), step = Math.max(1, ten * STEPS.find((s) => s * ten >= rough)), n = Math.max(1, Math.ceil(max / step) || 4);
  return Array.from({ length: n + 1 }, (_, i) => i * step);
}
const short = (n) => (n >= 1e5 ? +(n / 1e5).toFixed(1) + ' lakh' : n >= 1e4 ? +(n / 1e3).toFixed(1) + 'k' : n.toLocaleString('en-IN'));

// labels: names along the bottom. lines: [{ name, colour, values }] with one shared scale. bars draws columns instead.
export default function Chart({ labels, lines, bars, money, about }) {
  const box = useRef(), [w, setW] = useState(0), [on, setOn] = useState(-1), show = (v) => (money ? '₹' : '') + v.toLocaleString('en-IN');
  useEffect(() => { const o = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width))); o.observe(box.current); return () => o.disconnect(); }, []);
  const ticks = scale(Math.max(...lines.flatMap((l) => l.values))), top = ticks.at(-1), left = Math.max(...ticks.map((t) => short(t).length)) * 7.4 + (money ? 18 : 10), n = labels.length, wide = Math.max(0, w - left - 8);
  const slot = wide / n, x = (i) => (bars ? left + slot * (i + 0.5) : left + 4 + (n > 1 ? ((wide - 8) * i) / (n - 1) : wide / 2)), y = (v) => TOP + (H - TOP - BASE) * (1 - v / top), skip = Math.ceil(n / Math.max(2, Math.floor(wide / 62)));
  const near = (e) => { const p = e.clientX - box.current.getBoundingClientRect().left - left; setOn(Math.max(0, Math.min(n - 1, bars ? Math.floor(p / slot) : Math.round((p / wide) * (n - 1))))); };
  const key = (e) => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (by) { e.preventDefault(); setOn(Math.max(0, Math.min(n - 1, on + by))); } if (e.key === 'Escape') setOn(-1); };
  const barW = Math.min(26, Math.max(3, slot - (slot > 12 ? 6 : 2)));
  return (
    <div className="cht">
      {lines.length > 1 && <ul className="lgd">{lines.map((l) => <li key={l.name}><i style={{ background: l.colour }} />{l.name}</li>)}</ul>}
      <div ref={box} className="plt" tabIndex={0} role="group" aria-label={about + '. Use the left and right arrow keys to read each point.'} onKeyDown={key} onFocus={(e) => e.target.matches(':focus-visible') && on < 0 && setOn(n - 1)} onBlur={() => setOn(-1)} onPointerMove={near} onPointerDown={near} onPointerLeave={() => setOn(-1)}>
        {w > 0 && <svg width={w} height={H} aria-hidden="true">
          {ticks.map((t) => <g key={t}><path d={`M${left} ${Math.round(y(t)) + 0.5}H${w}`} className="grd" /><text x={left - 8} y={y(t) + 4} textAnchor="end">{money && '₹'}{short(t)}</text></g>)}
          {labels.map((l, i) => i % skip === 0 && (i + skip / 2 < n || i === 0) && <text key={i} x={x(i)} y={H - 6} textAnchor={!bars && i === 0 ? 'start' : 'middle'}>{l}</text>)}
          {on >= 0 && (bars ? <rect x={left + slot * on} y={TOP} width={slot} height={H - TOP - BASE} className="hov" /> : <path d={`M${x(on)} ${TOP}V${H - BASE}`} className="crs" />)}
          {lines.map((l) => (bars
            ? <g key={l.name} fill={l.colour}>{l.values.map((v, i) => { const h = H - BASE - y(v), r = Math.min(4, barW / 2, h); return v > 0 && <path key={i} d={`M${x(i) - barW / 2} ${H - BASE}v${-(h - r)}q0 ${-r} ${r} ${-r}h${barW - 2 * r}q${r} 0 ${r} ${r}v${h - r}z`} />; })}</g>
            : <g key={l.name}><path d={`M${l.values.map((v, i) => `${x(i)} ${y(v)}`).join('L')}L${x(n - 1)} ${H - BASE}L${x(0)} ${H - BASE}Z`} fill={l.colour} opacity=".09" /><path d={`M${l.values.map((v, i) => `${x(i)} ${y(v)}`).join('L')}`} fill="none" stroke={l.colour} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              {n <= 7 && l.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="4" fill={l.colour} className="dt" />)}{on >= 0 && <circle cx={x(on)} cy={y(l.values[on])} r="5" fill={l.colour} className="dt" />}</g>))}
        </svg>}
        {on >= 0 && <div className="tip" role="status" style={{ left: Math.max(74, Math.min(w - 74, x(on))) }}><b>{labels[on]}</b>{lines.map((l) => <span key={l.name}><i style={{ background: l.colour }} />{l.name}<em>{show(l.values[on])}</em></span>)}</div>}
      </div>
      <details className="tbl"><summary>Show as a table</summary><div><table><thead><tr><th scope="col">When</th>{lines.map((l) => <th key={l.name} scope="col">{l.name}</th>)}</tr></thead><tbody>{labels.map((l, i) => <tr key={i}><th scope="row">{l}</th>{lines.map((s) => <td key={s.name}>{show(s.values[i])}</td>)}</tr>)}</tbody></table></div></details>
    </div>
  );
}
