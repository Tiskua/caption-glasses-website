import { useState } from "react";
import styles from "../SystemExplorer.module.css";

export default function AppPreview() {
  const [translation, setTranslation] = useState(false);
  const [profanityFilter, setProfanityFilter] = useState(false);
  const [textSize, setTextSize] = useState(16);
  const [textHeight, setTextHeight] = useState(0);

  return (
    <div className={styles.appPreview}>
      <span className={styles.label}>ILLUSTRATIVE APP CONTROLS</span>

      <div className={styles.control}>
        <span>Translation</span>

        <button
          type="button"
          role="switch"
          aria-label="Translation"
          aria-checked={translation}
          className={`${styles.toggle} ${translation ? styles.enabled : ""}`}
          onClick={() => setTranslation(!translation)}
        />
      </div>

      <div className={styles.control}>
        <span>Profanity filter</span>

        <button
          type="button"
          role="switch"
          aria-label="Profanity filter"
          aria-checked={profanityFilter}
          className={`${styles.toggle} ${
            profanityFilter ? styles.enabled : ""
          }`}
          onClick={() => setProfanityFilter(!profanityFilter)}
        />
      </div>

      <div className={styles.control}>
        <span>Text size</span>

        <div className={styles.controlActions}>
          <button
            aria-label="Decrease text size"
            onClick={() => setTextSize((size) => Math.max(12, size - 2))}
          >
            −
          </button>

          <span>{textSize}</span>

          <button
            aria-label="Increase text size"
            onClick={() => setTextSize((size) => Math.min(24, size + 2))}
          >
            +
          </button>
        </div>
      </div>

      <div className={styles.control}>
        <span>Text height</span>

        <div className={styles.controlActions}>
          <button
            aria-label="Lower text"
            onClick={() => setTextHeight((height) => Math.max(-5, height - 1))}
          >
            ↓
          </button>

          <span>{textHeight}</span>

          <button
            aria-label="Raise text"
            onClick={() => setTextHeight((height) => Math.min(5, height + 1))}
          >
            ↑
          </button>
        </div>
      </div>
    </div>
  );
}
