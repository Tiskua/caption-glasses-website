import andre_galea from "../assets/team/andrea_galea.jpg";
import arnav_gawas from "../assets/team/arnav_gawas.png";
import branson_campbell from "../assets/team/branson_campbell.png";
import charlotte from "../assets/team/charlotte.png";
import cooper_miles from "../assets/team/cooper_miles.png";
import crab from "../assets/team/crab.png";
import mia_mcswain from "../assets/team/mia_mcswain.png";
import nathan_gerow from "../assets/team/nathan_gerow.png";
import nick_gilbert from "../assets/team/nick_gilbert.png";
import riley_barshak from "../assets/team/riley_barshak.jpg";

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export const teamLeadMembers: TeamMember[] = [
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

export const teamMembers: TeamMember[] = [
  {
    name: "Riley Barshak",
    role: "Embedded Software Engineer",
    image: riley_barshak,
  },
  {
    name: "Nick Gilbert",
    role: "Platform Engineer",
    image: nick_gilbert,
  },
  {
    name: "Andre Galea",
    role: "CAD Engineer",
    image: andre_galea,
  },
  {
    name: "Mia McSwain",
    role: "Graphic Designer",
    image: mia_mcswain,
  },
  {
    name: "Nathan Gerow",
    role: "Electrical Engineer",
    image: nathan_gerow,
  },
  {
    name: "Arnav Gawas",
    role: "{IDK}",
    image: arnav_gawas,
  },
  {
    name: "Branson Campbell",
    role: "Website Designer",
    image: branson_campbell,
  },
  {
    name: "Cooper Miles",
    role: "Backend Engineer",
    image: cooper_miles,
  },
];
