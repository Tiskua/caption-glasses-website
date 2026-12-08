import conversation from "../assets/demo/conversation-tall.svg";
import environment from "../assets/demo/environment-tall.svg";
import multipleSpeakers from "../assets/demo/multiple-speakers-tall.svg";

export interface CaptionFrame {
  text: string;
  speaker?: string;
  sound?: string;
  duration: number;
}

export interface DemoScenario {
  id: string;
  title: string;
  image: string;
  frames: CaptionFrame[];
}

export const demoScenarios: DemoScenario[] = [
  {
    id: "conversation",
    title: "Conversation",
    image: conversation,
    frames: [
      {
        text: "Hey! How's your day going?",
        duration: 3000,
      },
      {
        text: "Are you heading to class later?",
        duration: 3500,
      },
      {
        text: "I'll see you there!",
        duration: 2500,
      },
    ],
  },
  {
    id: "speakers",
    title: "Multiple Speakers",
    image: multipleSpeakers,
    frames: [
      {
        speaker: "Speaker 1",
        text: "Did you finish the prototype?",
        duration: 3000,
      },
      {
        speaker: "Speaker 2",
        text: "Almost! We're testing it now.",
        duration: 3500,
      },
      {
        speaker: "Speaker 1",
        text: "That's great!",
        duration: 2500,
      },
    ],
  },
  {
    id: "environment",
    title: "Environmental Sounds",
    image: environment,
    frames: [
      {
        text: "*Doorbell Ringing*",
        // sound: "Doorbell ringing",
        duration: 1500,
      },
      {
        text: "Can you grab the door?",
        // sound: "Doorbell ringing",
        duration: 3000,
      },
      {
        text: "Someone must be here.",
        duration: 3000,
      },
      {
        text: "Thanks!",
        duration: 2000,
      },
    ],
  },
];
