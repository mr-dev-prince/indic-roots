"use client";
import { Award, User } from "lucide-react";
import React, { useEffect, useState } from "react";

const LeaderBoard = () => {
  const [leaderboardData, setLeaderboardData] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch("/api/games/riddles/fetch-leaderboard");
        const data = await response.json();
        setLeaderboardData(data.leaderboard);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      }
    };

    fetchLeaderboard();
  }, []);

  return (
    <section className=" py-28 bg-gray-900 w-full flex flex-col items-center pt-24 text-gray-900">
      <div className="container px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-lg text-gray-600 leading-relaxed mb-10">
            Answer wisely. Knowledge is your only weapon here.
          </p>
        </div>

        <div className="bg-gray-100 border border-gray-300 rounded-3xl shadow-lg max-w-3xl mx-auto p-8">
          <div className="flex items-center gap-3 mb-6">
            <Award size={22} className="text-yellow-600" />
            <h2 className="text-2xl font-serif font-semibold">
              Top Scholars of Nalanda
            </h2>
          </div>

          <ul className="space-y-4 max-h-64 overflow-y-auto pr-2">
            {leaderboardData.map((player, index) => (
              <li
                key={index}
                className="flex justify-between items-center p-4 bg-white rounded-xl border border-gray-200 hover:border-gray-400 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 font-medium">
                      <User size={18} className="text-gray-700" />
                      {player.name}
                    </div>
                    <p className="text-xs text-gray-500">{player.title}</p>
                  </div>
                </div>
                <span className="font-bold text-gray-700">{player.score}</span>
              </li>
            ))}
          </ul>

          <p className="text-xs text-gray-500 mt-4 text-center">
            New explorers will emerge soon
          </p>
        </div>
      </div>
    </section>
  );
};

export default LeaderBoard;
