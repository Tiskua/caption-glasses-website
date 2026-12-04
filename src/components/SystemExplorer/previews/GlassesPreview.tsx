import styles from "../SystemExplorer.module.css";

const captions = [
  {
    speaker: "Speaker 1",
    text: "Have you seen the caption glasses?",
  },
  {
    speaker: "Speaker 2",
    text: "Yeah! How do they work?",
  },
  {
    speaker: "Environmental sound",
    text: "Door closing.",
  },
];

export default function GlassesPreview() {
  return (
    <div className={styles.displayPreview}>
      <span className={styles.displayLabel}>SIMULATED DISPLAY OUTPUT</span>

      <div className={styles.captions}>
        {captions.map((caption) => (
          <div key={caption.speaker} className={styles.caption}>
            <span className={styles.speaker}>[{caption.speaker}]</span>

            <p>{caption.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
