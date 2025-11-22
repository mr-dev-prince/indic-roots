import { BotMessageSquare } from "lucide-react";
import React from "react";
import Link from "next/link";

const FloatingChatButton = () => {
  return (
    <div className="fixed right-12 bottom-12 z-999">
      <div className="relative p-1 rounded-xl animated-border">
        <Link
          href="/chat"
          className="bg-amber-50 p-2 rounded-lg flex items-center justify-center"
        >
          <BotMessageSquare size={38} />
        </Link>
      </div>
    </div>
  );
};

export default FloatingChatButton;
