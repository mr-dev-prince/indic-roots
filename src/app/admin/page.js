"use client";

import sendEmail from "@/lib/sendEmail";
import { Loader } from "lucide-react";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSubs = async () => {
      const res = await fetch("/api/newsletter/subscribers");
      const data = await res.json();
      if (data.success) setSubscribers(data.data);
    };
    fetchSubs();
  }, []);

  const handleSend = async () => {
    if (!subject || !message) return alert("Subject and message are required");

    try {
      setLoading(true);

      for (const sub of subscribers) {
        await sendEmail({
          subject,
          email: sub.email,
          username: sub.username || sub.email.split("@")[0],
          message,
        });
      }

      alert("Newsletter sent");
      setSubject("");
      setMessage("");
    } catch (err) {
      console.error(err);
      alert("Failed to send");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-linear-to-br from-blue-800 via-sky-500 to-indigo-800 px-6 pt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl p-6 space-y-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Newsletter Broadcast
          </h1>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-600">
              Subject
            </label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="A note from India’s living heritage…"
              className="w-full rounded-lg border border-gray-300 bg-white/80 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-600">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={10}
              placeholder="Tell a story. Announce a festival. Preserve memory."
              className="w-full rounded-lg border border-gray-300 bg-white/80 px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <button
            onClick={handleSend}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition disabled:opacity-60"
          >
            {loading ? (
              <div className="w-full h-full">
                <Loader size={18} />
              </div>
            ) : (
              "Send to Subscribers"
            )}
          </button>
        </div>
        <div className="lg:col-span-2 bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Subscribed Users
          </h2>

          <div className="space-y-3 max-h-[520px] overflow-y-auto pr-2">
            {subscribers.length === 0 && (
              <p className="text-gray-500 text-sm">No subscribers yet.</p>
            )}

            {subscribers.map((user) => (
              <div
                key={user._id}
                className="flex flex-col gap-1 border border-gray-200 rounded-lg px-4 py-2 bg-white/60"
              >
                <span className="text-sm font-medium text-gray-800">
                  {user.email}
                </span>
                <span className="text-xs text-gray-500">
                  Joined {new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
