import styles from "./studio-manual.module.css"

/* Small line diagrams for the manual. Shapes only, not to scale.
   Words live in the page so they stay readable on a phone. */

type Shape = "huge" | "small" | "slap" | "delay"

const label: Record<Shape, string> = {
  huge: "A dry hit, a short gap, then a very long fade",
  small: "A dry hit with a short fade right behind it",
  slap: "A dry hit and one echo",
  delay: "A dry hit and a row of echoes getting quieter",
}

export function SpaceShape({ shape }: { shape: Shape }) {
  return (
    <svg viewBox="0 0 240 64" className={styles.shape} role="img" aria-label={label[shape]}>
      <line x1="0" y1="58" x2="240" y2="58" className={styles.shapeBase} />
      <rect x="8" y="8" width="6" height="50" className={styles.shapeDry} />
      {shape === "huge" && <path d="M34 58 C38 24 52 20 70 24 C120 34 180 50 236 58 Z" className={styles.shapeWet} />}
      {shape === "small" && <path d="M18 58 L18 26 C28 42 42 54 62 58 Z" className={styles.shapeWet} />}
      {shape === "slap" && <rect x="42" y="28" width="6" height="30" className={styles.shapeWet} />}
      {shape === "delay" &&
        [36, 29, 22, 16, 10, 5].map((h, i) => (
          <rect key={h} x={46 + i * 34} y={58 - h} width="6" height={h} className={styles.shapeWet} />
        ))}
    </svg>
  )
}

export function DuckDiagram() {
  const hits = [40, 130, 220, 310]
  const bass = `M0 92 ${hits.map((x) => `L${x} 92 L${x + 5} 112 C${x + 16} 112 ${x + 24} 92 ${x + 44} 92`).join(" ")} L400 92`
  return (
    <svg
      viewBox="0 0 400 128"
      className={styles.duck}
      role="img"
      aria-label="Each drum hit makes the bass level dip for a moment and come back"
    >
      <text x="0" y="12" className={styles.duckLabel}>Drums</text>
      <line x1="0" y1="56" x2="400" y2="56" className={styles.shapeBase} />
      {hits.map((x) => (
        <path key={x} d={`M${x} 56 L${x} 18 C${x + 4} 40 ${x + 10} 52 ${x + 20} 56 Z`} className={styles.shapeDry} />
      ))}
      <text x="0" y="82" className={styles.duckLabel}>Bass level</text>
      <path d={bass} className={styles.duckLine} />
    </svg>
  )
}
