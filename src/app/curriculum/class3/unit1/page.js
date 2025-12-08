export default function Unit1WhyWeTravel() {
  return (
    <main className="min-h-screen bg-linear-to-b from-emerald-50 via-white to-white py-16 px-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* ================= Hero ================= */}
        <section className="text-center space-y-6 pt-10">
          <span className="inline-flex items-center bg-emerald-100 text-emerald-700 text-sm font-semibold px-5 py-2 rounded-full">
            Class 3 · Unit 1
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Why Do We Travel?
          </h1>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Learn why people travel and how journeys help us discover new
            places, people, and cultures in a fun and easy way.
          </p>

          <div className="mt-8 rounded-3xl overflow-hidden shadow-lg">
            <img
              src="https://c8.alamy.com/comp/2G7D056/adventure-of-children-on-vacation-rural-countryside-landscape-with-meadow-and-road-childrens-cartoon-illustration-automotive-tourism-travel-kids-2G7D056.jpg"
              alt="Children traveling"
              className="w-full h-[420px] object-cover"
            />
          </div>
        </section>

        {/* ================= Meaning of Travel ================= */}
        <section className="bg-white rounded-3xl shadow-md p-10 space-y-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-2xl font-bold text-emerald-700">
              Meaning of Travel
            </h2>
            <span className="text-xs bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full">
              Concept
            </span>
          </div>

          <p className="text-slate-700 leading-relaxed text-lg">
            Travel means going from one place to another. We travel for fun,
            learning, festivals, holidays, and work.
          </p>

          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200">
            <p className="font-semibold text-emerald-800 mb-2">
              Remember this:
            </p>
            <p className="text-slate-700">
              Travel helps us learn new things and see the world.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow bg-black">
            <video
              src="/videos/why-we-travel.mp4"
              controls
              className="w-full object-cover"
            />
          </div>
        </section>

        {/* ================= Types of Travel ================= */}
        <section className="bg-white rounded-3xl shadow-md p-10 space-y-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-2xl font-bold text-emerald-700">
              Types of Travel
            </h2>
            <span className="text-xs bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full">
              Learn
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Short trips",
                desc: "Visiting nearby places",
                img: "https://media.istockphoto.com/id/1134685233/vector/young-family-goes-on-vacation.jpg?s=1024x1024&w=is&k=20&c=I0KvrRp5J9ZAhJNDet2p_laGXLAlpegSfz-ETIrUQ4E=",
              },
              {
                title: "Long vacations",
                desc: "Travelling to far places",
                img: "https://img.freepik.com/free-vector/gril-travelling-background_23-2147653230.jpg",
              },
              {
                title: "School trips",
                desc: "Travel with teachers and friends",
                img: "https://t4.ftcdn.net/jpg/03/56/98/29/360_F_356982901_Msi6GKFHgRmvX9jpELXzO5Zf5l5o6iPJ.jpg",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-emerald-50 rounded-2xl overflow-hidden border border-emerald-200 hover:shadow-md transition"
              >
                <img
                  src={item.img}
                  className="w-full h-44 object-cover"
                  alt={item.title}
                />
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-slate-800">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= Who are Tourists ================= */}
        <section className="bg-white rounded-3xl shadow-md p-10 space-y-8">
          <h2 className="text-2xl font-bold text-emerald-700">
            Who are Tourists?
          </h2>

          <p className="text-slate-700 text-lg leading-relaxed max-w-4xl">
            People who travel to new places are called visitors or tourists.
            Tourists love to see new places, eat new food, and learn about
            culture.
          </p>

          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200">
            <p className="font-semibold text-emerald-800 mb-2">
              Fun Fact:
            </p>
            <p className="text-slate-700">
              Tourists help cities grow by buying food, gifts, and tickets.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow bg-black">
            <video
              src="/videos/what-are-tourists.mp4"
              controls
              className="w-full object-cover"
            />
          </div>
        </section>

        {/* ================= Travel Helpers ================= */}
        <section className="bg-white rounded-3xl shadow-md p-10 space-y-10">
          <h2 className="text-2xl font-bold text-emerald-700">
            Travel Helpers
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Drivers", desc: "Drive buses and cars", img: "https://www.shutterstock.com/image-vector/bus-driver-cartoon-colored-clipart-600nw-2287233465.jpg" },
              { title: "Pilots", desc: "Fly airplanes", img: "https://i.pinimg.com/736x/de/50/9b/de509b5b7d1e0a474274b19c5edd3d95.jpg" },
              { title: "Guides", desc: "Show directions and tell stories", img: "https://t4.ftcdn.net/jpg/08/32/44/87/360_F_832448741_RVQJPx3PZjYdbGmTGOVctQO2MRNqoRAV.jpg" },
              { title: "Guards", desc: "Keep us safe", img: "https://thumbs.dreamstime.com/b/friendly-security-guard-standing-confidently-warm-welcoming-smile-350196207.jpg" },
              { title: "Station Staff", desc: "Help at bus and train stations", img: "https://thumbs.dreamstime.com/b/train-conductor-23108237.jpg" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 hover:shadow-md transition"
              >
                <img
                  src={item.img}
                  className="w-full h-80 object-contain rounded-xl"
                  alt={item.title}
                />
                <h3 className="mt-4 font-bold text-slate-800">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= Fun Activity ================= */}
        <section className="bg-linear-to-br from-emerald-600 to-emerald-700 rounded-3xl p-12 text-white text-center shadow-xl space-y-6">
          <h2 className="text-2xl font-bold">Fun Activity</h2>
          <p className="text-white/90 max-w-2xl mx-auto">
            Draw a picture of a place you would like to visit and write one line
            about why you want to go there.
          </p>

          <div className="bg-white/95 h-48 rounded-2xl border-2 border-dashed border-white text-slate-400 flex items-center justify-center">
            Drawing Space
          </div>
        </section>
      </div>
    </main>
  );
}
