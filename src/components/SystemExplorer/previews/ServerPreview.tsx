import styles from "../SystemExplorer.module.css";

const features = [
  {
    title: "Speech transcription",
    description: "Whisper converts audio into text.",
  },
  {
    title: "Speaker diarization",
    description: "Identifies and labels different voices.",
  },
  {
    title: "Sound classification",
    description: "YAMNet recognizes environmental sounds.",
  },
];

export default function ServerPreview() {
  return (
    <div className={styles.featureList}>
      {features.map((feature, index) => (
        <div key={feature.title} className={styles.feature}>
          <h4>
            {String(index + 1).padStart(2, "0")} — {feature.title}
          </h4>

          <p>{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
