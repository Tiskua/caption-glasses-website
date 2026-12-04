import styles from "./GlassesDiagram.module.css";

interface GlassesDiagramProps {
  caption?: string;
}

export default function GlassesDiagram({
  caption = "Hello, world.",
}: GlassesDiagramProps) {
  return (
    <div className={styles.diagram}>
      <span className={`${styles.corner} ${styles.topLeft}`}>+</span>
      <span className={`${styles.corner} ${styles.bottomRight}`}>+</span>

      <svg viewBox="0 0 720 450" className={styles.illustration}>
        {/* Figure title */}
        <text x="40" y="50" className={styles.label}>
          FIG 01 — CAPTION GLASSES
        </text>

        {/* Construction guidelines */}
        <g className={styles.guidelines}>
          <rect x="110" y="120" width="500" height="205" />
          <path d="M360 85V355" />
          <path d="M80 222H640" />
        </g>

        {/* Left lens */}
        <path
          className={styles.lens}
          d="M120 174
             L319 172
             L307 252
             Q302 302 248 302
             H186
             Q135 302 129 252
             Z"
        />

        {/* Right lens */}
        <path
          className={styles.lens}
          d="M401 172
             L600 174
             L591 252
             Q585 302 534 302
             H472
             Q418 302 413 252
             Z"
        />

        {/* Glasses frame */}
        <g className={styles.frame}>
          {/* Top frame */}
          <path d="M120 175 Q360 139 600 175" strokeWidth="31" />

          {/* Nose bridge */}
          <path d="M319 198 Q360 167 401 198" strokeWidth="15" />

          {/* Temples */}
          <path d="M120 172 L86 127" strokeWidth="17" />
          <path d="M600 172 L634 127" strokeWidth="17" />
        </g>

        {/* Frame highlight */}
        <path d="M120 175 Q360 139 600 175" className={styles.frameHighlight} />

        {/* Caption displayed in lens */}
        <text x="505" y="236" textAnchor="middle" className={styles.caption}>
          {caption}
        </text>

        {/* AR display annotation */}
        <g className={styles.annotation}>
          <path d="M60 88 H145 L187 163" />
          <text x="60" y="80">
            AR DISPLAY
          </text>
        </g>

        {/* Live text annotation */}
        <g className={styles.annotation}>
          <path d="M480 263 L545 342 H625" />
          <text x="490" y="367">
            LIVE TEXT
          </text>
        </g>

        {/* Footer label */}
        <text x="40" y="410" className={styles.label}>
          HARDWARE / SOFTWARE / ACCESSIBILITY
        </text>
      </svg>
    </div>
  );
}
