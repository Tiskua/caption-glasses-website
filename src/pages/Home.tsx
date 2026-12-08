import { Link, NavLink } from "react-router";

import rileyGlasses from "../assets/riley.png";

import IconCard from "../components/IconCard/IconCard";
import Section from "../components/Section/Section";

import TeamMemberCard from "../components/TeamMemberCard/TeamMemberCard";

import AccentBars from "../components/AccentBars/AccentBars";
import GlassesPreview from "../components/GlassesPreview";
import ProjectBanner from "../components/ProjectBanner/ProjectBanner";

import { benefits, steps } from "../data/homeData";
import { teamLeadMembers } from "../data/teamData";

import { FiArrowUpRight } from "react-icons/fi";
import CaptionDemo from "../components/CaptionDemo/CaptionDemo";
import CornerMarkers from "../components/CornerMarker/CornerMarker";
import SectionHeader from "../components/Section/SectionHeader";
import styles from "../styles/pages/HomePage.module.css";

export default function Home() {
  return (
    <main className="page-container">
      {/* Hero */}
      <Section id="hero" className={styles.hero} animated={false}>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>
            <span className={styles.threeBars}>///</span>A STUDENT PROJECT
          </div>

          <h1 className={styles.heroTitle}>
            REAL-TIME <br />
            CAPTIONS <br />
            <span>IN GLASSES.</span>
          </h1>

          <p className={styles.heroDescription}>
            We're building a pair of smart glasses that turns speech into live
            captions, right in your field of view.
          </p>

          <div className={styles.actions}>
            <Link to="/Project" className="primary-button">
              See the project
            </Link>

            <a href="#demo-section" className="secondary-button">
              Try the Demo
            </a>
          </div>
        </div>

        <div className={styles.heroPreview}>
          <GlassesPreview />
        </div>
      </Section>

      {/* How it works */}
      <Section id="project-section" className={styles.processSection}>
        <CornerMarkers />

        <AccentBars count={4} className={styles.processAccent} />

        <SectionHeader
          label="How it works"
          title="From Speech to Captions"
          description="Audio in, text out — here's the process."
        />

        <ol className={styles.stepsGrid}>
          {steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <IconCard
                icon={step.icon}
                title={`${index + 1}. ${step.title}`}
                description={step.description}
              />
            </li>
          ))}
        </ol>
      </Section>

      {/* Why it matters */}
      <Section id="why-section" className={styles.whySection}>
        <div className={styles.whyLayout}>
          <div className={styles.whyContent}>
            <SectionHeader
              label="Why it matters"
              title="A More Accessible World"
              description="Caption Glasses help make everyday conversations more inclusive and accessible."
            />

            <div className={styles.benefitsGrid}>
              {benefits.map((benefit) => (
                <IconCard key={benefit.title} {...benefit} />
              ))}
            </div>
          </div>

          <div className={styles.imageContainer}>
            <div className={styles.imageWrapper}>
              <img
                src={rileyGlasses}
                className={styles.image}
                alt="Caption Glasses prototype"
              />
            </div>

            <svg
              className={styles.outline}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polyline points="0,79 37,0 55,0" />
              <polyline points="0,79 20,100 38,100" />
            </svg>
          </div>
        </div>

        <AccentBars count={5} className={styles.whyAccent} />
      </Section>

      {/* Interactive Demo */}
      <Section id="demo-section">
        <SectionHeader
          label="Experience it"
          title="See What We Hear."
          description="Experience how Caption Glasses bring conversations
    and surrounding sounds directly into your field of view."
        />

        <CaptionDemo />

        <p className={styles.demoDisclaimer}>
          * This is an interactive simulation of the Caption Glasses experience,
          not live transcription.
        </p>
      </Section>
      {/* Technology */}
      <Section id="technology-section" className={styles.technology} bordered>
        <SectionHeader
          label="Technology"
          title="ENGINEERED FOR ACCESSIBILITY."
          description="Combining hardware, software, and artificial intelligence to make conversations more accessible."
        />

        <div className={styles.technologyGrid}>
          <div className={styles.technologyItem}>
            <span className="text-mono text-muted">01</span>
            <h3>Speech Recognition</h3>
            <p>Converting spoken conversations into readable text.</p>
          </div>

          <div className={styles.technologyItem}>
            <span className="text-mono text-muted">02</span>
            <h3>Sound Recognition</h3>
            <p>Recognizing important sounds in the surrounding environment.</p>
          </div>

          <div className={styles.technologyItem}>
            <span className="text-mono text-muted">03</span>
            <h3>Augmented Reality</h3>
            <p>
              Presenting useful information directly in the user's field of
              view.
            </p>
          </div>
        </div>
      </Section>

      {/* Team */}
      <Section id="team-section" className={styles.teamSection}>
        <SectionHeader
          label="The Team"
          title="Meet the People Behind the Project"
          description="A student-led team building technology to make everyday communication more accessible."
        />

        <div className={styles.teamGrid}>
          {teamLeadMembers.map((member) => (
            <TeamMemberCard key={member.name} {...member} />
          ))}
          <NavLink to="/Team" className={styles.team_cta}>
            <div className={styles.team_cta_label}>/// THE PEOPLE</div>

            <div className={styles.team_cta_content}>
              <h3>
                It takes
                <br />a team.
              </h3>

              <p>Meet everyone behind Caption Glasses.</p>
            </div>

            <span className={styles.team_cta_button}>
              View full team <FiArrowUpRight />
            </span>

            <span className={styles.cta_corner_top}>+</span>
            <span className={styles.cta_corner_bottom}>+</span>
          </NavLink>
        </div>
      </Section>

      {/* Project banner */}
      <Section id="development-section" className={styles.developmentSection}>
        <SectionHeader
          label="Development"
          title="Always evolving."
          description="We're continuously improving the hardware and software behind Caption Glasses."
        />

        <ProjectBanner />
      </Section>
    </main>
  );
}
