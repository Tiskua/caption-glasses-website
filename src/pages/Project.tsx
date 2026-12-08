import { CiServer } from "react-icons/ci";
import { Gi3dGlasses } from "react-icons/gi";
import { IoPhonePortraitOutline } from "react-icons/io5";

import { useState } from "react";
import ArchitectureCard from "../components/ArchitecureCard/ArchitectureCard";
import CapabilityCard from "../components/CapabilityCard/CapabilityCard";
import GlassesDiagram from "../components/GlassesDiagram/GlassesDiagram";
import Section from "../components/Section/Section";
import SectionHeader from "../components/Section/SectionHeader";
import SystemExplorer from "../components/SystemExplorer/SystemExplorer";
import styles from "../styles/pages/ProjectPage.module.css";

const architecture = [
  {
    label: "01 / Capture",
    icon: IoPhonePortraitOutline,
    title: "The App",
    description: "Captures audio from nearby conversations.",
  },
  {
    label: "02 / Process",
    icon: CiServer,
    title: "Jet Server",
    description: "Processes audio using AI-powered speech recognition.",
  },
  {
    label: "03 / Display",
    icon: Gi3dGlasses,
    title: "The Glasses",
    description: "Displays live captions in the user's field of view.",
  },
];

const capabilities = [
  {
    symbol: "Aa",
    title: "Live captions",
    description: "Speech converted into text as it happens.",
  },
  {
    symbol: "[S1]",
    title: "Speaker labels",
    description: "Differentiate voices in conversations.",
  },
  {
    symbol: "~~~",
    title: "Sound recognition",
    description: "Environmental sounds become visual alerts.",
  },
  {
    symbol: "A↔文",
    title: "Translation",
    description: "Translation controls in the mobile app.",
  },
  {
    symbol: "T+",
    title: "Custom display",
    description: "Adjust caption size and position.",
  },
  {
    symbol: "[–]",
    title: "Audio privacy",
    description: "Audio is not stored on Jet.",
  },
];

export default function Project() {
  const [caption, setCaption] = useState("Hello World.");
  return (
    <main className="page-container">
      {/* Project Introduction */}
      <Section
        id="project-section"
        className={styles.hero}
        animated={false}
        bordered
      >
        <SectionHeader
          as="h1"
          label="THE PROJECT"
          title="BEHIND THE GLASSES"
          description="Real-time speech transcription, environmental sound recognition, and augmented reality. Built by students at Rochester Institute of Technology."
        />

        <div className={styles.preview}>
          <GlassesDiagram caption={caption} />
          <div className={styles.inputContainer}>
            <label htmlFor="caption-input" className={styles.inputLabel}>
              <span>///</span> CUSTOM CAPTION
            </label>

            <input
              id="caption-input"
              type="text"
              className={styles.captionInput}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Enter a caption..."
              maxLength={15}
            />

            <div className={styles.inputFooter}>
              <span>TYPE TO UPDATE THE AR DISPLAY</span>
              <span>{caption.length} / 15</span>
            </div>
          </div>
        </div>
      </Section>

      {/* System Architecture */}
      <Section
        id="architecture-section"
        className={styles.architecture}
        bordered
      >
        <SectionHeader
          label="01 - System Architecture"
          title="THREE PARTS. ONE SYSTEM."
          description="From the microphone to the display, every component has a role."
        />

        <div className={styles.cardsContainer}>
          {architecture.map((item) => (
            <ArchitectureCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section id="components-section" className={styles.components} bordered>
        <SectionHeader
          label="02 - Under the Hood"
          title="A CLOSER LOOK."
          description="Explore the hardware and software that make Caption Glasses possible."
        />

        <SystemExplorer />
      </Section>

      <Section
        id="capabilities-section"
        className={styles.capabilities}
        bordered
      >
        <SectionHeader
          label="03 — Capabilities"
          title="More than just subtitles."
        />

        <div className={styles.capabilitiesGrid}>
          {capabilities.map((capability, index) => (
            <CapabilityCard
              key={capability.title}
              number={index + 1}
              {...capability}
            />
          ))}
        </div>
      </Section>

      {/* Whats Next */}

      <Section id="development-section" className={styles.development} corners>
        <SectionHeader
          align="center"
          label="04 - Whats Next"
          title="Building Our Own."
          description="We're continuously improving the hardware and software behind Caption Glasses."
        />

        <div className={styles.actions}>
          <a href="/Events" className="primary-button">
            Explore our events
          </a>

          <a href="/Team" className="secondary-button">
            Meet the team
          </a>
        </div>
      </Section>
    </main>
  );
}
