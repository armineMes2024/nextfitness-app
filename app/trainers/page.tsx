"use client";

import { useState } from "react";
import trainersData from "@/data/trainers.json";
import Navbar from "@/components/Navbar";

export default function Trainers() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Strength", "Yoga", "Cardio"];

  const filtered = trainersData.filter((t) => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
    // const matchFilter = filter === "All" || t.role === filter;
    const matchFilter =
  filter === "All" || t.category === filter;
    return matchSearch && matchFilter;
  });

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* TITLE */}
      <h1 className="text-4xl font-bold text-center mt-20">
        Our Trainers 💪
      </h1>

      {/* SEARCH */}
      <div className="max-w-4xl mx-auto mt-6 px-6">
        <input
          type="text"
          placeholder="Search trainer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/10 border border-white/20"
        />
      </div>

      {/* FILTER */}
      <div className="flex justify-center gap-4 mt-6 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-xl transition ${
              filter === c
                ? "bg-red-500"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 p-6 max-w-6xl mx-auto">
        {filtered.length > 0 ? (
          filtered.map((t) => (
            <div
              key={t.id}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* IMAGE */}
              <img
                src={t.image}
                alt={t.name}
                className="w-full h-64 object-cover"
              />

              {/* CONTENT */}
              <div className="p-4">
                <h2 className="text-xl font-semibold">{t.name}</h2>
                <p className="text-gray-400">{t.role}</p>

                {/* ⭐ RATING (fake) */}
                <p className="text-yellow-400 mt-1">⭐⭐⭐⭐⭐</p>

                <p className="text-sm mt-2 text-gray-400">
                  {t.description}
                </p>

                <button className="mt-4 w-full bg-red-500 py-2 rounded-xl hover:scale-105 transition">
                  Book Trainer
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-400">
            No trainers found 😢
          </p>
        )}
      </div>
    </main>
  );
}