export const systemData = [
  {
    id: "server",
    tab: "01 / SERVER",
    label: "COMPONENT 01 / JET",
    title: "The brains behind the glasses.",
    description:
      "Our GPU compute server at RIT processes incoming audio in real time using Python and AI models.",
    technologies: ["Python", "Whisper", "YAMNet", "WebSocket"],
  },
  {
    id: "app",
    tab: "02 / APP",
    label: "COMPONENT 02 / APP",
    title: "Connecting everything together.",
    description:
      "The mobile app captures speech, streams audio to Jet, and relays the returned captions to the glasses.",
    technologies: ["Microphone", "WebSocket", "Bluetooth LE"],
  },
  {
    id: "glasses",
    tab: "03 / GLASSES",
    label: "COMPONENT 03 / GLASSES",
    title: "Words in your field of view.",
    description:
      "A Raspberry Pi Zero W runs a Pygame program that renders live captions and sound alerts to the AR display over HDMI.",
    technologies: ["Raspberry Pi", "Pygame", "HDMI", "BLE"],
  },
] as const;
