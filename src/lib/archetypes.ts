export interface Archetype {
  id: string;
  name: string;
  tagline: string;
  description: string;
  emoji: string;
  color: string;
  safeWord: string;
  turnOns: string[];
  turnOffs: string[];
  keywords: string[];
}

export const ARCHETYPES: Archetype[] = [
  {
    id: "hustle-dom",
    name: "The Hustle Dominant",
    tagline: "5am cold plunge, 5:01am inbox zero.",
    description:
      "You don't post about work-life balance, you post through it. Every caption is a dare. You want your network to feel a little guilty just for sleeping eight hours. Rest is for people who haven't found their passion yet.",
    emoji: "🥵",
    color: "#ff2d78",
    safeWord: "PTO",
    turnOns: ["4am gym selfies", "\"no days off\"", "grind season", "outworking everyone in the room"],
    turnOffs: ["work-life balance", "boundaries", "a calm Tuesday"],
    keywords: [
      "hustle", "grind", "5am", "outwork", "no days off", "rise and grind",
      "crushing it", "never stop", "sleep when", "10x", "relentless",
    ],
  },
  {
    id: "humble-brag-sub",
    name: "The Humble-Brag Submissive",
    tagline: "\"I'm just so blessed and humbled, honestly.\"",
    description:
      "You need everyone to know you won, but you need to be begged to admit it first. Every flex arrives wrapped in false modesty. You live for the comment that says 'you deserve this' — you were fishing for it the whole time.",
    emoji: "🙇",
    color: "#c026d3",
    safeWord: "Humbled",
    turnOns: ["\"honored to announce\"", "surprise promotions", "self-deprecating captions that aren't", "being told you deserve it"],
    turnOffs: ["bragging outright", "silence in the comments", "no one noticing"],
    keywords: [
      "humbled", "honored", "blessed", "grateful", "thrilled to announce",
      "so lucky", "can't believe", "pinch me", "speechless", "overwhelmed with gratitude",
    ],
  },
  {
    id: "synergy-fetishist",
    name: "The Synergy Fetishist",
    tagline: "Let's circle back and double-click on that.",
    description:
      "Plain English does nothing for you anymore. You need the jargon — thick, dense, unnecessary jargon — before a sentence can excite you. You've never touched a base in your life, but you've touched a hundred bases at work.",
    emoji: "🔗",
    color: "#7c3aed",
    safeWord: "Bandwidth",
    turnOns: ["circle back", "low-hanging fruit", "deep dive", "let's take this offline"],
    turnOffs: ["saying what you mean", "one-syllable words", "a straight answer"],
    keywords: [
      "synergy", "leverage", "circle back", "bandwidth", "low-hanging fruit",
      "deep dive", "touch base", "ideate", "actionable", "holistic",
      "ecosystem", "stakeholders", "alignment", "move the needle", "paradigm",
    ],
  },
  {
    id: "growth-masochist",
    name: "The Growth-Mindset Masochist",
    tagline: "Thank you, adversity, may I have another.",
    description:
      "You don't just tolerate discomfort, you post a 900-word caption thanking it. Every setback becomes a 'growth opportunity.' You'd frame a rejection letter if it taught you something about resilience.",
    emoji: "📈",
    color: "#f97316",
    safeWord: "Feedback",
    turnOns: ["failure as feedback", "getting comfortable being uncomfortable", "levelling up", "a good hard lesson"],
    turnOffs: ["easy wins", "things going fine as planned", "not learning anything"],
    keywords: [
      "growth mindset", "failure is feedback", "level up", "uncomfortable",
      "push myself", "lessons learned", "resilience", "grow through what you go through",
      "journey", "setback", "comeback",
    ],
  },
  {
    id: "networking-voyeur",
    name: "The Networking Voyeur",
    tagline: "Let's connect. No really. LET'S CONNECT.",
    description:
      "You collect connections like they're conquests. 500+ isn't enough, it's never enough. You watch other people's open-to-work banners the way some people watch the horizon — hungrily, and a little too long.",
    emoji: "👀",
    color: "#06b6d4",
    safeWord: "Pending",
    turnOns: ["\"open to opportunities\"", "DM me", "expanding the network", "a mutual connection"],
    turnOffs: ["ignored requests", "private profiles", "\"not accepting invites\""],
    keywords: [
      "let's connect", "dm me", "open to opportunities", "expand my network",
      "reach out", "would love to connect", "always looking to connect",
      "grow my network", "connections",
    ],
  },
  {
    id: "micromanagement-sub",
    name: "The Micromanagement Submissive",
    tagline: "Please. Give me the checklist. All of it.",
    description:
      "You want to be told exactly what to do, in bullet points, with a deadline attached. Ambiguity makes you nervous in a way you find suspiciously thrilling. A well-formatted Gantt chart does things to you.",
    emoji: "📋",
    color: "#22c55e",
    safeWord: "Deadline",
    turnOns: ["a detailed checklist", "clear deliverables", "someone double-checking your work", "a strict deadline"],
    turnOffs: ["\"just figure it out\"", "no clear owner", "open-ended tasks"],
    keywords: [
      "attention to detail", "checklist", "deadline", "accountability",
      "process", "sop", "step by step", "action items", "deliverables",
      "follow up",
    ],
  },
  {
    id: "thought-leader-exhibitionist",
    name: "The Thought-Leader Exhibitionist",
    tagline: "Unpopular opinion: I need you all watching me think.",
    description:
      "You don't post, you perform. Every take is a 'hot take,' every observation gets a numbered thread. You need the whole feed to witness you have an idea in real time, ideally with a selfie attached.",
    emoji: "🎤",
    color: "#eab308",
    safeWord: "Engagement",
    turnOns: ["\"unpopular opinion\"", "a good thread", "a controversial take that isn't", "1,000+ reactions"],
    turnOffs: ["low engagement", "no comments", "being ignored"],
    keywords: [
      "unpopular opinion", "hot take", "thread", "here's why", "my take",
      "thought leadership", "controversial", "let that sink in", "read that again",
      "agree or disagree",
    ],
  },
  {
    id: "praise-kink",
    name: "The Team Praise-Kink",
    tagline: "Couldn't have done it without this INCREDIBLE team.",
    description:
      "You need to shout it from the rooftops: the team is amazing, everyone crushed it, kudos all around. It reads generous. It is generous. It's also a little bit of a group scene and you're clearly directing it.",
    emoji: "🏆",
    color: "#f43f5e",
    safeWord: "Kudos",
    turnOns: ["shoutouts", "\"amazing team\"", "tagging everyone", "a group win"],
    turnOffs: ["solo credit", "an untagged teammate", "silence from HR"],
    keywords: [
      "proud of my team", "shoutout", "kudos", "amazing team",
      "could not have done it without", "incredible team", "team effort",
      "so proud of", "give it up for",
    ],
  },
  {
    id: "workaholic-rope-bunny",
    name: "The Workaholic Rope Bunny",
    tagline: "Tied to Slack. Loving every notification.",
    description:
      "You're bound to the job and you like the friction. \"Always on\" isn't a complaint in your captions, it's a badge. Burnout reads like a brag when you write it, and honestly, that's the tell.",
    emoji: "⛓️",
    color: "#8b5cf6",
    safeWord: "Offline",
    turnOns: ["always on", "weekend emails", "can't stop won't stop", "one more Slack ping"],
    turnOffs: ["a real vacation", "an out-of-office reply", "unplugging"],
    keywords: [
      "burnout", "always on", "weekends", "can't stop won't stop",
      "sleep is for", "answering emails at midnight", "never logged off",
      "work never stops",
    ],
  },
  {
    id: "vanilla-networker",
    name: "The Vanilla Networker (Missionary Position of LinkedIn)",
    tagline: "Just... a normal update, honestly.",
    description:
      "No jargon, no thirst traps for engagement, no thanking adversity for the growth. You post like a person clocking in. It's rare. It's a little suspicious. Some might even call it kinky in its own restrained way.",
    emoji: "😇",
    color: "#94a3b8",
    safeWord: "N/A — you're already safe",
    turnOns: ["a clear subject line", "an actual Tuesday", "saying what happened"],
    turnOffs: ["unnecessary jargon", "manufactured drama"],
    keywords: [],
  },
];
