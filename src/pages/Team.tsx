import EventsBanner from "../components/EventsBanner/EventsBanner";
import Section from "../components/Section/Section";
import SectionHeader from "../components/Section/SectionHeader";
import TeamMemberCard from "../components/TeamMemberCard/TeamMemberCard";
import { teamLeadMembers, teamMembers } from "../data/teamData";
import styles from "../styles/pages/TeamPage.module.css";
export default function Team() {
  return (
    <main className="page-container">
      <Section id="hero" className={styles.hero} animated={false}>
        <SectionHeader
          as="h1"
          label="The People Behind the Project"
          title="MEET THE TEAM"
          description="A group of students building technology that makes everyday conversations more accessible."
          className={styles.heroHeader}
        />
      </Section>
      <Section id="leadership-section" className={styles.pastEvents}>
        <SectionHeader
          label="01 - Project Leadership"
          title="People Leading the Way"
        />

        <div className={styles.leadershipGrid}>
          {teamLeadMembers.map((member) => (
            <TeamMemberCard
              key={member.name}
              {...member}
              lead
              description="A short biography about the team lead."
            />
          ))}
        </div>
      </Section>
      <Section id="contributor-section" className={styles.pastEvents}>
        <SectionHeader label="02 - Contributors" title="Meet the builders." />

        <div className={styles.contributorGrid}>
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.name} {...member} />
          ))}
        </div>
      </Section>
      <EventsBanner />
    </main>
  );
}
