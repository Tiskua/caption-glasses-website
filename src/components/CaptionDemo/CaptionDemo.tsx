import { useEffect, useState } from "react";
import { FiPlay, FiSquare, FiVolume2 } from "react-icons/fi";

import { demoScenarios } from "../../data/demoData";
import styles from "./CaptionDemo.module.css";

export default function CaptionDemo() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const [captionSize, setCaptionSize] = useState(22);
  const [captionHeight, setCaptionHeight] = useState(10);
  const [showCaptions, setShowCaptions] = useState(true);

  const scenario = demoScenarios[scenarioIndex];
  const frame = scenario.frames[frameIndex];

  useEffect(() => {
    if (!playing) return;

    const timeout = setTimeout(() => {
      setFrameIndex((previous) => (previous + 1) % scenario.frames.length);
    }, frame.duration);

    return () => clearTimeout(timeout);
  }, [playing, frameIndex, frame.duration, scenario]);

  function selectScenario(index: number) {
    setPlaying(false);
    setScenarioIndex(index);
    setFrameIndex(0);
  }

  function togglePlayback() {
    if (playing) {
      setPlaying(false);
    } else {
      setFrameIndex(0);
      setPlaying(true);
    }
  }

  return (
    <div className={styles.demo}>
      {/* Simulated glasses display */}
      <div className={styles.viewport}>
        <img
          src={scenario.image}
          className={styles.background}
          alt={scenario.title}
        />

        <div className={styles.hud} />

        <div className={styles.status}>
          <span className={styles.statusDot} />
          {playing ? "DEMO PLAYING" : "SIMULATED VIEW"}
        </div>

        {/* Environmental sounds */}
        {playing && frame.sound && (
          <div className={styles.soundNotification}>
            <FiVolume2 />
            {frame.sound}
          </div>
        )}

        {/* Caption overlay */}
        {showCaptions && (
          <div
            className={styles.captions}
            style={{
              fontSize: `${captionSize}px`,
              bottom: `${captionHeight}%`,
            }}
          >
            {playing && frame.speaker && (
              <span className={styles.speaker}>{frame.speaker}</span>
            )}

            <span key={`${scenarioIndex}-${frameIndex}`}>
              {playing ? frame.text : "Press play to start the demo."}
            </span>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <div className={styles.controlHeading}>
          <span>///</span> DEMO CONTROLS
        </div>

        <div className={styles.controlGroup}>
          <label>Select scenario</label>

          {demoScenarios.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.scenarioButton} ${
                scenarioIndex === index ? styles.active : ""
              }`}
              onClick={() => selectScenario(index)}
              aria-pressed={scenarioIndex === index}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className={styles.controlGroup}>
          <label htmlFor="caption-size">Caption size — {captionSize}px</label>

          <input
            id="caption-size"
            type="range"
            min={14}
            max={32}
            value={captionSize}
            onChange={(event) => setCaptionSize(Number(event.target.value))}
          />
        </div>

        {/* <div className={styles.controlGroup}>
          <label htmlFor="caption-height">Caption position</label>

          <input
            id="caption-height"
            type="range"
            min={5}
            max={60}
            value={captionHeight}
            onChange={(event) => setCaptionHeight(Number(event.target.value))}
          />
        </div> */}

        <label className={styles.toggle}>
          Show captions
          <input
            type="checkbox"
            checked={showCaptions}
            onChange={(event) => setShowCaptions(event.target.checked)}
          />
        </label>

        <button
          type="button"
          className={styles.playButton}
          onClick={togglePlayback}
        >
          {playing ? <FiSquare /> : <FiPlay />}
          {playing ? "Stop demo" : "Play demo"}
        </button>
      </div>
    </div>
  );
}
