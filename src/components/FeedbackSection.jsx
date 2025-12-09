"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";

export default function FeedbackSection() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState([]);

  const fetchFeedbacks = async () => {
    const res = await fetch("/api/feedback/list");
    const data = await res.json();
    setList(data);
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const submitFeedback = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message, rating }),
    });

    if (res.ok) {
      setName("");
      setMessage("");
      setRating(5);
      fetchFeedbacks();
    }

    setLoading(false);
  };

  return (
    <section className="bg-gray-950 text-white py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        {/* Feedback Form */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Share Your Feedback</h2>
          <form onSubmit={submitFeedback} className="space-y-5">
            <input
              className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <textarea
              rows={4}
              placeholder="Your Feedback..."
              className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />

            {/* Rating */}
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <button key={i} type="button" onClick={() => setRating(i)}>
                  <Star
                    size={24}
                    className={
                      i <= rating ? "text-yellow-400" : "text-gray-600"
                    }
                    fill={i <= rating ? "#facc15" : "none"}
                  />
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-orange-600 hover:bg-orange-500 rounded-full"
            >
              {loading ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>
        </div>

        {/* Testimonials */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Testimonials</h2>

          <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2">
            {list.length === 0 && (
              <p className="text-gray-500">No feedback yet.</p>
            )}

            <div className="h-96 overflow-y-auto space-y-4">
              {list?.map((fb) => (
                <div
                  key={fb._id}
                  className="bg-gray-900 border border-gray-800 p-5 rounded-xl"
                >
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-semibold">{fb.name}</h3>
                    <div className="flex gap-1">
                      {[...Array(fb.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="text-yellow-400"
                          fill="#facc15"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {fb.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
