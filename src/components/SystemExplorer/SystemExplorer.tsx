import { useId, useState } from "react";
import { systemData } from "./systemData";

import AppPreview from "./previews/AppPreview";
import GlassesPreview from "./previews/GlassesPreview";
import ServerPreview from "./previews/ServerPreview";

import styles from "./SystemExplorer.module.css";

const previews = {
  server: ServerPreview,
  app: AppPreview,
  glasses: GlassesPreview,
};

export default function SystemExplorer() {
  const [activeTab, setActiveTab] = useState(0);
  const id = useId();

  const component = systemData[activeTab];
  const Preview = previews[component.id];

  return (
    <div className={styles.explorer}>
      {/* Navigation tabs */}
      <div
        className={styles.tabs}
        role="tablist"
        aria-label="System components"
      >
        {systemData.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={activeTab === index}
            aria-controls={`${id}-panel`}
            className={`${styles.tab} ${
              activeTab === index ? styles.active : ""
            }`}
            onClick={() => setActiveTab(index)}
          >
            {item.tab}
          </button>
        ))}
      </div>

      {/* Selected component */}
      <div
        className={styles.panel}
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${activeTab}`}
      >
        <div key={component.id} className={styles.panelContent}>
          <div className={styles.content}>
            <span className={styles.label}>{component.label}</span>

            <h3 className={styles.title}>{component.title}</h3>

            <p className={styles.description}>{component.description}</p>

            <div className={styles.technologies}>
              {component.technologies.map((technology) => (
                <span key={technology} className={styles.tag}>
                  {technology}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.preview}>
            <Preview />
          </div>
        </div>
      </div>
    </div>
  );
}
