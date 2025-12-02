import { Puzzle, Music, Scroll, Brain } from "lucide-react";

export const games = [
  {
    id: 1,
    title: "Bharat Quiz Challenge",
    category: "Trivia",
    difficulty: "Medium",
    players: "12k+ Players",
    description:
      "Test your knowledge of Indian dynasties, festivals, and geography. Race against the clock to top the leaderboard!",
    icon: <Brain size={32} />,
    color: "bg-purple-100 text-purple-600",
    image:
      "https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=600&auto=format&fit=crop", // Generic quiz/thoughtful image
    cta: "Start Quiz",
    link:"/games/quiz"
  },
  // {
  //   id: 2,
  //   title: "Monument Constructor",
  //   category: "Puzzle",
  //   difficulty: "Hard",
  //   players: "8k+ Players",
  //   description:
  //     "Piece together the architectural marvels of India. Rebuild the Taj Mahal, Hampi Chariot, and Konark Wheel.",
  //   icon: <Puzzle size={32} />,
  //   color: "bg-orange-100 text-orange-600",
  //   image:
  //     "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=600&auto=format&fit=crop", // Taj Mahal
  //   cta: "Solve Puzzle",
  //   link:"/games/quiz"
  // },
  {
    id: 3,
    title: "Raga & Rhythm",
    category: "Music",
    difficulty: "Easy",
    players: "5k+ Players",
    description:
      "Can you identify the instrument? Listen to clips of Sitar, Tabla, and Flute and match them to the correct classical master.",
    icon: <Music size={32} />,
    color: "bg-pink-100 text-pink-600",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop", // Instruments/Music
    cta: "Play Music",
    link:"/games/guess-the-instrument"
  },
  {
    id: 4,
    title: "The Lost Manuscript",
    category: "Adventure",
    difficulty: "Expert",
    players: "15k+ Players",
    description:
      "A text-based RPG set in ancient Nalanda. Solve riddles, find hidden scrolls, and unlock the secrets of the Vedas.",
    icon: <Scroll size={32} />,
    color: "bg-amber-100 text-amber-700",
    image:
      "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=600&auto=format&fit=crop", // Old paper/scrolls
    cta: "Begin Journey",
    link:"/games/riddles"
  },
];
