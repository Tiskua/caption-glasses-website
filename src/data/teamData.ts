import charlotte from "../assets/team/charlotte.png";
import crab from "../assets/team/crab.png";
export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Charlotte George",
    role: "Original Founder",
    image: charlotte,
  },
  {
    name: "Owen Steir",
    role: "Current Team Lead",
    image: crab,
  },
];
