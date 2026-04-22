import Navbar from "@/components/Navbar";

export default function Pricing() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <h1 className="text-4xl font-bold text-center mt-10">
        Pricing Plans
      </h1>

      <div className="grid md:grid-cols-3 gap-6 p-6 max-w-6xl mx-auto mt-10">
        
        {/* BASIC */}
        <div className="bg-white border rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition">
          <h2 className="text-2xl font-bold">Basic</h2>
          <p className="text-gray-500 mt-2">For beginners</p>

          <p className="text-3xl font-bold mt-4">$20</p>
          <p className="text-sm text-gray-500">/ month</p>

          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>✔ Access to gym</li>
            <li>✔ Basic programs</li>
            <li>✔ Community support</li>
          </ul>

          <button className="mt-6 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition">
            Choose Plan
          </button>
        </div>

        {/* PRO */}
        <div className="bg-black text-white rounded-2xl p-6 shadow-xl scale-105">
          <h2 className="text-2xl font-bold">Pro</h2>
          <p className="text-gray-300 mt-2">Most popular</p>

          <p className="text-3xl font-bold mt-4">$50</p>
          <p className="text-sm text-gray-300">/ month</p>

          <ul className="mt-4 space-y-2 text-sm">
            <li>✔ All Basic features</li>
            <li>✔ Personal trainer</li>
            <li>✔ Custom programs</li>
          </ul>

          <button className="mt-6 w-full bg-white text-black py-2 rounded-xl hover:bg-gray-200 transition">
            Choose Plan
          </button>
        </div>

        {/* PREMIUM */}
        <div className="bg-white border rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition">
          <h2 className="text-2xl font-bold">Premium</h2>
          <p className="text-gray-500 mt-2">Full experience</p>

          <p className="text-3xl font-bold mt-4">$90</p>
          <p className="text-sm text-gray-500">/ month</p>

          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>✔ Everything in Pro</li>
            <li>✔ 24/7 support</li>
            <li>✔ Nutrition plan</li>
          </ul>

          <button className="mt-6 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition">
            Choose Plan
          </button>
        </div>

      </div>
    </main>
  );
}