import {
  Scroll,
  Landmark,
  Sword,
  BookOpen,
  Flag,
  Crown,
  Anchor,
  Feather,
} from "lucide-react";

export const timelineEvents = [
  {
    year: "3300 BCE - 1300 BCE",
    era: "Indus Valley Civilization",
    title: "The Dawn of Urbanization",
    description:
      "One of the world's three early civilizations. Known for advanced urban planning, baked brick houses, elaborate drainage systems, water supply systems, and clusters of large non-residential buildings.",
    icon: <Landmark size={24} />,
    image:
      "https://images.unsplash.com/photo-1615838458967-2529c1d25556?q=80&w=600&auto=format&fit=crop", // Mohenjo-daro/Ruins vibe
  },
  {
    year: "1500 BCE - 500 BCE",
    era: "Vedic Period",
    title: "The Age of Scriptures",
    description:
      "The period when the Vedas were composed. This era laid the foundations of Hindu philosophy, social structure, and Sanskrit literature. The epics Ramayana and Mahabharata took shape.",
    icon: <BookOpen size={24} />,
    image:
      "https://images.unsplash.com/photo-1570165301856-618f1a76c3c2?q=80&w=600&auto=format&fit=crop", // Ancient text/Scripture vibe
  },
  {
    year: "321 BCE - 185 BCE",
    era: "Mauryan Empire",
    title: "Unification of Bharat",
    description:
      "Founded by Chandragupta Maurya with Chanakya's aid. Under Emperor Ashoka, the empire reached its zenith, spreading Buddhism and peace (Dhamma) across Asia after the Kalinga War.",
    icon: <Crown size={24} />,
    image:
      "https://images.unsplash.com/photo-1560100160-6a487aa5f479?q=80&w=600&auto=format&fit=crop", // Ashoka Pillar/Stupa
  },
  {
    year: "319 CE - 543 CE",
    era: "Gupta Empire",
    title: "The Golden Age",
    description:
      "A period of immense progress in science, mathematics, astronomy, and arts. Aryabhatta invented Zero, and Kalidasa wrote his masterpieces. The temple architecture styles began to evolve.",
    icon: <Feather size={24} />,
    image:
      "https://images.unsplash.com/photo-1626114105073-28967810c873?q=80&w=600&auto=format&fit=crop", // Ancient Coin/Art
  },
  {
    year: "1526 CE - 1857 CE",
    era: "Mughal Empire",
    title: "Art & Architecture",
    description:
      "Known for administrative centralization and a unique blend of Persian and Indian culture. This era gave India iconic monuments like the Taj Mahal, Red Fort, and a rich tradition of cuisine and music.",
    icon: <Sword size={24} />,
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=600&auto=format&fit=crop", // Taj Mahal/Red Fort
  },
  {
    year: "1858 CE - 1947 CE",
    era: "British Raj & Freedom",
    title: "The Struggle for Independence",
    description:
      "From the Revolt of 1857 to the non-violent movements led by Mahatma Gandhi. A time of great struggle, sacrifice, and the eventual birth of the world's largest democracy.",
    icon: <Flag size={24} />,
    image:
      "https://images.unsplash.com/photo-1566743822591-891c3f0e9228?q=80&w=600&auto=format&fit=crop", // Colonial India/Gateway of India
  },
];
