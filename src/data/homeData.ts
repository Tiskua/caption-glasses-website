import type { IconType } from "react-icons";

import { FaUsers } from "react-icons/fa";
import { Gi3dGlasses } from "react-icons/gi";
import { HiOutlineMicrophone } from "react-icons/hi";
import { IoMdChatboxes } from "react-icons/io";
import { IoText } from "react-icons/io5";
import { RiVoiceprintFill } from "react-icons/ri";

interface IconCardData {
  icon: IconType;
  title: string;
  description: string;
}

export const steps: IconCardData[] = [
  {
    icon: HiOutlineMicrophone,
    title: "Capture",
    description: "Microphones pick up nearby speech.",
  },
  {
    icon: RiVoiceprintFill,
    title: "Transcribe",
    description: "Convert audio to text in real time.",
  },
  {
    icon: IoText,
    title: "Display",
    description: "Render captions on a small display.",
  },
  {
    icon: Gi3dGlasses,
    title: "See",
    description: "Read live captions through the lenses.",
  },
];

export const benefits: IconCardData[] = [
  {
    icon: IoMdChatboxes,
    title: "Real-Time",
    description: "Live captions with low latency.",
  },
  {
    icon: FaUsers,
    title: "Inclusive",
    description: "Built to support the deaf and hard of hearing community.",
  },
];
