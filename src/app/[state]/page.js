"use client";
import { StateData } from "@/constants/StateData";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";

import {
  Landmark,
  Drum,
  Music,
  Utensils,
  ShoppingBag,
  Hotel,
  MapPin,
  Sun,
  Calendar,
} from "lucide-react";

export default function Page() {
  const params = useParams();
  const stateParam = params.state.toLowerCase();

  const data = StateData.find(
    (item) => item.state.name.toLowerCase() === stateParam
  );

  if (!data) return null;

  return (
    <div className="min-h-screen text-white bg-linear-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      {/* Overlay */}
      <div className="min-h-screen bg-black/60 backdrop-blur-sm">
        {/* Hero */}
        <section className="text-center py-28 px-6 max-w-6xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold tracking-wide"
          >
            {data.state.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto"
          >
            {data.state.overview.description}
          </motion.p>

          <div className="flex justify-center gap-3 mt-6 text-orange-400">
            <Calendar size={20} />
            <span className="text-sm">
              Best Time: {data.state.overview.bestTimeToVisit}
            </span>
          </div>
        </section>

        {/* Attractions */}
        <section className="space-y-20 px-6 max-w-7xl mx-auto">
          {data.state.attractions.map((place, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                i % 2 !== 0 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <img
                src={place.image}
                className="w-full h-[340px] object-cover rounded-3xl shadow-2xl"
              />

              <div>
                <div className="flex gap-2 items-center text-orange-400">
                  <Landmark />
                  <h2 className="text-3xl font-bold">{place.name}</h2>
                </div>

                <p className="mt-4 text-gray-300 leading-relaxed">
                  {place.description}
                </p>

                <div className="flex gap-2 mt-3 text-orange-400 text-sm">
                  <MapPin size={16} />
                  {place.location}
                </div>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Food */}
        <section className="mt-32 px-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 text-orange-400 mb-10">
            <Utensils />
            <h2 className="text-3xl font-bold">Must Try Foods</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {data.state.food.map((food, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6"
              >
                <img
                  src={food.image}
                  className="w-full h-[260px] object-cover rounded-2xl"
                />
                <h3 className="mt-4 text-xl font-semibold text-orange-300">
                  {food.name}
                </h3>
                <p className="mt-2 text-gray-300 text-sm">{food.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Dance & Festivals */}
        <section className="mt-32 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Dance */}
          <div className="space-y-10">
            <div className="flex gap-2 text-orange-400 items-center">
              <Drum />
              <h2 className="text-3xl font-bold">Dance</h2>
            </div>

            {data.state.dance.map((d, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="space-y-3"
              >
                <img
                  src={d.image}
                  className="w-full h-[260px] object-cover rounded-2xl shadow-xl"
                />
                <h3 className="text-lg text-orange-300 font-semibold">
                  {d.name}
                </h3>
                <p className="text-gray-300 text-sm">{d.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Festivals */}
          <div className="space-y-10">
            <div className="flex gap-2 text-orange-400 items-center">
              <Music />
              <h2 className="text-3xl font-bold">Festivals</h2>
            </div>

            {data.state.festivals.map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="space-y-3"
              >
                <img
                  src={f.image}
                  className="w-full h-[260px] object-cover rounded-2xl shadow-xl"
                />
                <h3 className="text-lg text-orange-300 font-semibold">
                  {f.name}
                </h3>
                <p className="text-gray-300 text-sm">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Travel Cards */}
        <section className="mt-32 px-6 pb-24 max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            {
              icon: Hotel,
              title: "Stay",
              text: "Luxury heritage hotels and desert camps.",
            },
            {
              icon: ShoppingBag,
              title: "Shopping",
              text: "Bandhani, handicrafts, jewelry, and art.",
            },
            {
              icon: Sun,
              title: "Travel Tips",
              text: "Stay hydrated and respect local traditions.",
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center"
              >
                <Icon className="mx-auto text-orange-400 mb-4" />
                <h3 className="text-xl font-bold text-orange-300">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm mt-3">{item.text}</p>
              </motion.div>
            );
          })}
        </section>

        {/* Map */}
        <section className="max-w-7xl mx-auto px-6 pb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-xl"
          >
            <div className="p-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Rajasthan on Map</h2>
                <p className="text-sm text-gray-400">
                  Interactive geographic view
                </p>
              </div>
              <span className="px-3 py-1 text-xs bg-orange-500/20 text-orange-300 rounded-full">
                Live
              </span>
            </div>

            <div className="w-full h-[420px]">
              <iframe
                title={`${data.state.name} Map`}
                src="https://www.google.com/maps?q=Rajasthan,India&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
