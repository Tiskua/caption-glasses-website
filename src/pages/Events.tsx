import imagine2025 from "../assets/imagine2025.jpg";
import imagine2026 from "../assets/imagine2026.jpg";
import imagine from "../assets/imagineRIT.png";
import opensauce from "../assets/open_sauce.jpg";

import EventCard from "../components/EventCard/EventCard";
import FeaturedEvent from "../components/EventCard/FeaturedEvent";

import Section from "../components/Section/Section";
import SectionHeader from "../components/Section/SectionHeader";

import styles from "../styles/pages/EventsPage.module.css";

const pastEvents = [
  {
    id: "open-sauce-2026",
    title: "Open Sauce",
    category: "Maker Fair",
    year: 2026,
    image: opensauce,
    description: "Brought our project across the country to Open Sauce 2026.",
  },
  {
    id: "imagine-rit-2026",
    title: "Imagine RIT",
    category: "Innovation Festival",
    year: 2026,
    image: imagine2026,
    description:
      "Presented our project at the Creativity and Innovation Festival.",
  },
  {
    id: "imagine-rit-2025",
    title: "Imagine RIT",
    category: "Innovation Festival",
    year: 2025,
    image: imagine2025,
    description: "Bringing Caption Glasses to the RIT community.",
  },
];

export default function Events() {
  return (
    <main className="page-container">
      {/* Introduction */}
      <Section id="hero" className={styles.hero} animated={false}>
        <SectionHeader
          as="h1"
          label="Beyond the Workshop"
          title="Taking Our Project to the World"
          description="From the workshop to the exhibition floor. See where we've been and where we're headed next."
          className={styles.heroHeader}
        />
      </Section>

      {/* Upcoming Event */}
      <Section id="upcoming-section" className={styles.upcoming}>
        <FeaturedEvent
          title="Imagine RIT"
          year={2027}
          location="Rochester Institute of Technology"
          description="Planned appearance · April 24, 2027"
          image={imagine}
          href="https://www.rit.edu/imagine/"
        />
      </Section>

      {/* Past Events */}
      <Section id="past-section" className={styles.pastEvents}>
        <SectionHeader
          label="Where We've Been"
          title="Past Events"
          description="Sharing our work, connecting with communities, and bringing Caption Glasses beyond the workshop."
        />

        <div className={styles.eventsGrid}>
          {pastEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>
      </Section>
    </main>
  );
}
