import Link from "next/link";
import Navbar from "@/components/Navbar";
const programs = [
  {
    title: "Fat Burn",
    image: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Muscle Gain",
    image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Yoga Flow",
    image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=800&q=80",
  },
];


export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white">

      <Navbar />

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">

        {/* glow */}
        <div className="absolute w-[500px] h-[500px] bg-red-500 blur-[150px] opacity-20 rounded-full top-10" />

        {/* dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        <h1 className="relative z-10 text-6xl md:text-7xl font-extrabold tracking-tight leading-tight">
          Train Like a <span className="text-red-500">Champion</span> 💪
        </h1>

        <p className="relative z-10 text-gray-400 mt-6 text-lg max-w-xl">
          Premium fitness programs designed for strength, energy and transformation.
        </p>

        <div className="relative z-10 flex gap-4 mt-10">
          <Link
            href="/programs"
            className="px-10 py-4 bg-red-500 rounded-2xl font-semibold hover:scale-105 transition"
          >
            Start Training
          </Link>

          <Link
            href="/pricing"
            className="px-10 py-4 border border-white/20 rounded-2xl hover:bg-white/10 transition"
          >
            View Plans
          </Link>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="py-24 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Popular Programs
        </h2>

        {/* <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {["Fat Burn", "Muscle Gain", "Yoga Flow"].map((item) => (
            <div
              key={item}
              className="group bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:scale-105 transition"
            >
              <img
                src="https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=800&q=80"
                alt="program"
                className="h-40 w-full object-cover rounded-xl mb-4"
              />
              <h3 className="text-xl font-bold group-hover:text-red-400 transition">
                {item}
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                Premium workout designed for your goals.
              </p>
            </div>
          ))}

        </div> */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
  {programs.map((p) => (
    <div
      key={p.title}
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
    >
      {/* IMAGE */}
      <img
        src={p.image}
        className="w-full h-64 object-cover transition duration-700 group-hover:scale-110"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* CONTENT */}
      <div className="absolute bottom-0 p-6">
        <h3 className="text-2xl font-bold group-hover:text-red-400 transition">
          {p.title}
        </h3>

        <p className="text-gray-300 text-sm mt-2 opacity-0 group-hover:opacity-100 transition duration-500">
          Premium training program for best results.
        </p>
      </div>
    </div>
  ))}
</div>
      </section>

      {/* TRAINERS PREVIEW */}
      <section className="py-24 border-t border-white/10 text-center">
        <h2 className="text-4xl font-bold mb-10">Meet Our Trainers</h2>

        <Link
          href="/trainers"
          className="px-8 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition"
        >
          View All Trainers →
        </Link>
      </section>

      {/* STATS */}
      <section className="py-24 border-t border-white/10">
        <div className="grid md:grid-cols-3 text-center gap-10">

          <div>
            <h3 className="text-5xl font-bold text-red-500">500+</h3>
            <p className="text-gray-400 mt-2">Active Clients</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold text-red-500">50+</h3>
            <p className="text-gray-400 mt-2">Professional Trainers</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold text-red-500">1000+</h3>
            <p className="text-gray-400 mt-2">Workouts Completed</p>
          </div>

        </div>
      </section>

      {/* WHY */}
      <section className="py-24 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            "Elite Trainers",
            "Custom Plans",
            "24/7 Support"
          ].map((item) => (
            <div
              key={item}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
              <p className="text-gray-400 mt-2 text-sm">
                Premium experience designed for maximum results.
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 text-center relative">

        <div className="absolute w-[400px] h-[400px] bg-red-500 blur-[140px] opacity-20 rounded-full bottom-0" />

        <h2 className="text-5xl font-bold">
          Ready to Transform?
        </h2>

        <p className="text-gray-400 mt-4">
          Join thousands already training with us.
        </p>

        <Link
          href="/pricing"
          className="inline-block mt-8 px-10 py-4 bg-red-500 rounded-2xl hover:scale-105 transition font-semibold"
        >
          Join Now
        </Link>
      </section>

    </main>
  );
}