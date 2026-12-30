import styles from "./studio-manual.module.css"

/* Patch sheet for the LA-610 MkII. Simplified line diagram, not a replica.
   Pass a new settings object to draw another instrument. Leave a setting
   out and it is drawn dashed, meaning "not logged yet". */

type Position = "up" | "middle" | "down"

export type La610Settings = {
  gain?: string
  input?: string
  pad?: Position
  polarity?: Position
  phantom?: Position
  level?: number
  highFreq?: Position
  highGain?: string
  lowFreq?: Position
  lowGain?: string
  peakReduction?: number
  compGain?: number
  mode?: string
}

type Tick = { label: string; angle: number }

const spread = (labels: string[], step: number): Tick[] =>
  labels.map((label, i) => ({ label, angle: (i - (labels.length - 1) / 2) * step }))

const GAIN = spread(["-10", "-5", "0", "+5", "+10"], 36)
const INPUT = spread(["500", "2.0K", "Line", "47K", "2.2M"], 44)
const EQ = spread(["-9", "-6", "-4.5", "-3", "-1.5", "0", "+1.5", "+3", "+4.5", "+6", "+9"], 30)
const MODE = spread(["Byp", "Comp", "Limit"], 48)
const DIAL = spread(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], 30)

const at = (cx: number, cy: number, r: number, angle: number) => {
  const a = (angle * Math.PI) / 180
  return {
    x: Number((cx + r * Math.sin(a)).toFixed(1)),
    y: Number((cy - r * Math.cos(a)).toFixed(1)),
  }
}

function Knob({
  cx, cy, r, title, titleY, ticks, angle, active, readout,
}: {
  cx: number
  cy: number
  r: number
  title: string
  titleY: number
  ticks: Tick[]
  angle?: number
  active?: string
  readout?: string
}) {
  const from = at(cx, cy, r * 0.3, angle ?? 0)
  const to = at(cx, cy, r - 1, angle ?? 0)
  return (
    <g>
      <text x={cx} y={titleY} className={styles.panelTitle}>{title}</text>
      {ticks.map((t) => {
        const p = at(cx, cy, r + (r > 30 ? 16 : 21), t.angle)
        return (
          <text
            key={t.label}
            x={p.x}
            y={p.y + 4}
            className={t.label === active ? styles.panelTickOn : styles.panelTick}
          >
            {t.label}
          </text>
        )
      })}
      {r > 30 && ticks.map((t) => {
        const a = at(cx, cy, r + 3, t.angle)
        const b = at(cx, cy, r + 6, t.angle)
        return <line key={t.label} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={styles.panelNotch} />
      })}
      <circle cx={cx} cy={cy} r={r} className={angle === undefined ? styles.panelUnset : styles.panelKnob} />
      {angle !== undefined && <circle cx={cx} cy={cy} r={r * 0.76} className={styles.panelCap} />}
      {angle !== undefined && (
        <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} className={styles.panelPointer} />
      )}
      {readout && <text x={cx} y={cy + r + 19} className={styles.panelReadout}>{readout}</text>}
    </g>
  )
}

function Stepped(props: {
  cx: number
  cy: number
  title: string
  titleY: number
  ticks: Tick[]
  value?: string
}) {
  const { value, ...rest } = props
  return <Knob {...rest} r={23} active={value} angle={props.ticks.find((t) => t.label === value)?.angle} />
}

function Dial({ value, ...rest }: { cx: number; cy: number; title: string; titleY: number; value?: number }) {
  return (
    <Knob
      {...rest}
      r={42}
      ticks={DIAL}
      angle={value === undefined ? undefined : (value - 5) * 30}
      readout={value === undefined ? undefined : String(value)}
    />
  )
}

function Toggle({
  x, y, up, middle, down, value,
}: {
  x: number
  y: number
  up: string
  middle?: string
  down: string
  value?: Position
}) {
  const offset = value === "up" ? -8 : value === "down" ? 8 : 0
  const cls = (p: Position) => (value === p ? styles.panelTickOn : styles.panelTick)
  return (
    <g>
      <text x={x} y={y - 22} className={cls("up")}>{up}</text>
      <text x={x} y={y + 31} className={cls("down")}>{down}</text>
      {middle && <text x={x - 27} y={y + 4} className={cls("middle")}>{middle}</text>}
      <rect x={x - 7} y={y - 16} width={14} height={32} rx={7} className={value ? styles.panelKnob : styles.panelUnset} />
      {value && <circle cx={x} cy={y + offset} r={5} className={styles.panelLever} />}
    </g>
  )
}

export default function La610Panel({ settings: s, caption }: { settings: La610Settings; caption: string }) {
  return (
    <figure className={styles.panel}>
      <div className={styles.panelFace} role="img" aria-label={`LA-610 patch sheet. ${caption}`}>
        <svg viewBox="0 0 356 290" className={styles.panelPreamp} aria-hidden="true">
          <Stepped cx={72} cy={84} title="Gain" titleY={22} ticks={GAIN} value={s.gain} />
          <text x={36} y={170} className={styles.panelTick}>Mic</text>
          <text x={108} y={170} className={styles.panelTick}>Hi-Z</text>
          <Stepped cx={72} cy={222} title="Input" titleY={278} ticks={INPUT} value={s.input} />
          <Toggle x={164} y={58} up="-15 dB" down="Pad" value={s.pad} />
          <Toggle x={164} y={146} up="Out Ø" down="In Ø" value={s.polarity} />
          <Toggle x={164} y={234} up="+48V" down="Off" value={s.phantom} />
          <Dial cx={276} cy={146} title="Level" titleY={62} value={s.level} />
        </svg>
        <svg viewBox="0 0 210 290" className={styles.panelEq} aria-hidden="true">
          <Toggle x={56} y={84} up="7K" middle="10K" down="4.5K" value={s.highFreq} />
          <Stepped cx={146} cy={84} title="High" titleY={22} ticks={EQ} value={s.highGain} />
          <Toggle x={56} y={216} up="100" middle="200" down="70" value={s.lowFreq} />
          <Stepped cx={146} cy={216} title="Low" titleY={154} ticks={EQ} value={s.lowGain} />
        </svg>
        <svg viewBox="0 0 384 290" className={styles.panelComp} aria-hidden="true">
          <Dial cx={76} cy={146} title="Peak Reduction" titleY={62} value={s.peakReduction} />
          <Dial cx={212} cy={146} title="Comp Gain" titleY={62} value={s.compGain} />
          <Stepped cx={328} cy={150} title="Mode" titleY={204} ticks={MODE} value={s.mode} />
        </svg>
      </div>
      <figcaption className={styles.small}>{caption}</figcaption>
    </figure>
  )
}
