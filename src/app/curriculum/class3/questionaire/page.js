export default function Class3Questionaire() {
  return (
    <main className="min-h-screen bg-gray-800 py-16 px-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* ===== Hero ===== */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-emerald-700">
            Class 3 – Questionaire
          </h1>
          <p className="text-slate-600 text-lg">
            Answer these fun questions based on what you learned.
          </p>
        </section>

        {/* ===== MCQs ===== */}
        <section className="bg-white rounded-3xl shadow-md p-10 space-y-8">

          {[
            {
              q: "1. What is travel?",
              options: [
                "Sleeping at home",
                "Going from one place to another",
                "Watching TV",
                "Reading books",
              ],
            },
            {
              q: "2. Why do people travel?",
              options: [
                "For fun and learning",
                "To sleep",
                "To stay angry",
                "To break things",
              ],
            },
            {
              q: "3. A short visit to a nearby place is called?",
              options: ["Short trip", "Long vacation", "Office work", "Homework"],
            },
            {
              q: "4. People who travel to new places are called?",
              options: ["Teachers", "Doctors", "Tourists", "Farmers"],
            },
            {
              q: "5. Who flies an aeroplane?",
              options: ["Driver", "Guide", "Pilot", "Guard"],
            },
            {
              q: "6. What is India’s National Flag called?",
              options: ["Tiranga", "Red Flag", "White Flag", "Green Flag"],
            },
            {
              q: "7. What animal is India’s National Animal?",
              options: ["Lion", "Elephant", "Tiger", "Dog"],
            },
            {
              q: "8. Which bird is India’s National Bird?",
              options: ["Parrot", "Sparrow", "Peacock", "Crow"],
            },
            {
              q: "9. Which flower is India’s National Flower?",
              options: ["Rose", "Lotus", "Sunflower", "Lily"],
            },
            {
              q: "10. What is the name of India’s National Anthem?",
              options: [
                "Vande Mataram",
                "Jana Gana Mana",
                "Saare Jahan Se Achha",
                "India Song",
              ],
            },
            {
              q: "11. Which monument is also called the symbol of love?",
              options: ["Qutub Minar", "Red Fort", "Taj Mahal", "Hawa Mahal"],
            },
            {
              q: "12. The Himalayan Mountains are located in which part of India?",
              options: ["North", "South", "East", "West"],
            },
            {
              q: "13. The Thar Desert is a ______.",
              options: ["River", "Sea", "Desert", "Forest"],
            },
            {
              q: "14. Which water body lies to the south of India?",
              options: ["Indian Ocean", "Pacific Ocean", "Arctic Ocean", "Red Sea"],
            },
            {
              q: "15. What do travel guides do?",
              options: [
                "Cook food",
                "Show directions and help tourists",
                "Build houses",
                "Fly planes",
              ],
            },
          ].map((item, index) => (
            <div key={index} className="space-y-4">
              <h3 className="font-semibold text-slate-800">{item.q}</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {item.options.map((opt, i) => (
                  <label
                    key={i}
                    className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-xl cursor-pointer hover:bg-emerald-100"
                  >
                    <input type="radio" name={`q${index}`} />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* ===== Short Answer Questions ===== */}
        <section className="bg-white rounded-3xl shadow-md p-10 space-y-6">
          <h2 className="text-2xl font-bold text-emerald-700">
            Short Answer Questions
          </h2>

          {[
            "16. Name any one travel helper.",
            "17. Write the capital of any one Indian state.",
            "18. Name one famous monument of India.",
            "19. Name one festival of India.",
            "20. Why is travel important?",
          ].map((q, index) => (
            <div key={index} className="space-y-2">
              <p className="font-medium text-slate-800">{q}</p>
              <textarea
                placeholder="Write your answer here..."
                className="w-full border rounded-xl p-3 min-h-[60px]"
              />
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
