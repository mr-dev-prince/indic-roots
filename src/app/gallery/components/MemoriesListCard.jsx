"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const MemoriesListCard = ({ memory }) => {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <>
      <div
        onClick={() => setActiveImage(memory.imageUrl)}
        className="bg-white rounded-xl shadow p-4 break-inside-avoid"
      >
        {memory.imageUrl && (
          <Image
            src={memory.imageUrl}
            alt="memory"
            width={400}
            height={300}
            className="rounded-lg object-cover"
          />
        )}

        {memory.text && (
          <p className="mt-3 text-slate-700 text-sm">{memory.text}</p>
        )}

        <p className="mt-2 text-xs text-slate-400">
          {new Date(memory.createdAt).toLocaleDateString()}
        </p>
      </div>
      <div>
        {activeImage && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 text-white/80 hover:text-white"
            >
              <X size={28} />
            </button>
            <Image
              height={600}
              width={600}
              src={activeImage}
              alt="Memory preview"
              className="max-w-[90%] max-h-[85%] object-cover rounded-xl shadow-2xl"
            />
          </div>
        )}
      </div>
    </>
  );
};

export default MemoriesListCard;
