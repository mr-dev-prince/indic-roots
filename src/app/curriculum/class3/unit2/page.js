import Image from "next/image";
const page = () => {
  return (
    <main className="min-h-screen bg-linear-to-b from-emerald-50 to-white py-16 px-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-20 pt-10">
        {/* ================= Hero ================= */}
        <section className="text-center space-y-6">
          <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-semibold px-5 py-2 rounded-full">
            Class 3 · Unit 2
          </span>

          <h1 className="text-4xl font-bold text-slate-900">
            National Symbols of India
          </h1>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Learn about the special symbols that represent the pride, unity, and
            identity of our country, India.
          </p>

          {/* IMAGE PLACEHOLDER */}
          <Image
            src="https://skillotoys.com/cdn/shop/products/Buy_Wooden_India_s_National_Symbols_Puzzle_-_SkilloToys_6.jpg?v=1690726968&width=1946"
            alt="National Symbols of India"
            width={600}
            height={400}
            className="w-full h-[700px] object-cover mx-auto rounded-2xl shadow-lg"
          />

          {/* 
            VIDEO PROMPT (40 seconds, landscape):
            "Animated educational video showing India's national symbols one by one: 
            Indian flag waving, Ashoka lions emblem rotating, school children singing Jana Gana Mana, 
            tiger walking in a forest, peacock dancing in rain, lotus blooming in water, 
            rupee symbol appearing final, bright, child-friendly, colourful style."
          */}
        </section>

        {/* ================= Symbols Table Cards ================= */}
        <section className="bg-white rounded-3xl shadow-md p-10 space-y-10">
          <h2 className="text-2xl font-bold text-emerald-700 text-center">
            Symbols of India
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                symbol: "National Flag",
                name: "Tiranga",
                meaning: "Courage, peace and growth",
                img: "https://media.istockphoto.com/id/152496990/photo/the-indian-flag-flying-high-on-top-of-a-flag-pole.jpg?s=612x612&w=0&k=20&c=pk11gHTEcbpzHhz1d-VU2aekOM5iQY4P3wvcxu9vOxA=",
              },
              {
                symbol: "National Emblem",
                name: "Lions of Ashoka",
                meaning: "Strength and truth",
                img: "https://www.studyiq.com/articles/wp-content/uploads/2023/01/20162158/National-Emblem-of-india.jpg",
              },
              {
                symbol: "National Anthem",
                name: "Jana Gana Mana",
                meaning: "Love for our country",
                img: "https://i.ytimg.com/vi/QQ5yUy8r0o0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDQDNXTMJ8nVgQCwrX0DZuacmpuCw",
              },
              {
                symbol: "National Animal",
                name: "Tiger",
                meaning: "Power and bravery",
                img: "https://www.emom.in/wp-content/uploads/2019/08/national_animal_of_india.jpg",
              },
              {
                symbol: "National Bird",
                name: "Peacock",
                meaning: "Beauty and grace",
                img: "https://t3.ftcdn.net/jpg/02/10/38/60/360_F_210386047_VU8Aooz1m7jmbjdc2jcNERWQ1noCSDPo.jpg",
              },
              {
                symbol: "National Flower",
                name: "Lotus",
                meaning: "Purity",
                img: "https://www.cheggindia.com/wp-content/uploads/2025/08/gk-45399-national-flower-of-india-v1.png",
              },
              {
                symbol: "National Currency",
                name: "Indian Rupee",
                meaning: "Our economic identity",
                img: "https://i.pinimg.com/736x/7d/2f/ef/7d2fef3101706302748dba77ff132aef.jpg",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-4"
              >
                <h3 className="text-lg font-bold text-slate-900">
                  {item.symbol}
                </h3>
                <p className="text-sm text-slate-700">
                  <strong>Name:</strong> {item.name}
                </p>
                <p className="text-sm text-slate-700">
                  <strong>Stands for:</strong> {item.meaning}
                </p>

                {/* IMAGE PLACEHOLDER */}
                <Image
                  src={
                    item.img ||
                    "https://i0.wp.com/seds.org/wp-content/uploads/2020/02/placeholder.png?fit=1200%2C800&ssl=1"
                  }
                  alt={item.symbol}
                  width={300}
                  height={300}
                  className="object-contain rounded-2xl shadow-md outline-1 outline-blue-400"
                  Image
                  Placeholder
                />

                {/*
                  VIDEO PROMPT (40 seconds, landscape):
                  "Short animated clip showing {item.name} clearly with soft background music and simple text labels for children."
                */}
              </div>
            ))}
          </div>
        </section>

        {/* ================= Value Education ================= */}
        <section className="bg-linear-to-br from-emerald-600 to-emerald-700 rounded-3xl p-12 text-white text-center shadow-xl space-y-6">
          <h2 className="text-2xl font-bold">Value Education</h2>

          <p className="text-white/90 max-w-3xl mx-auto">
            We must respect our national symbols. Always stand properly during
            the national anthem. Keep the national flag clean and safe.
          </p>

          {/* IMAGE PLACEHOLDER */}
          <div className="bg-white/90 h-48 rounded-2xl border border-dashed border-white text-slate-400 flex items-center justify-center">
            Image Placeholder – Children respecting the flag
          </div>

          {/*
            VIDEO PROMPT (40 seconds, landscape):
            "Classroom scene where children stand respectfully during the national anthem, 
            teacher guiding them, bright school environment, soft patriotic background music."
          */}
        </section>
      </div>
    </main>
  );
};

export default page;
