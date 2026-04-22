"use client";

import { useEffect, useRef, useState } from "react";
import programsData from "@/data/programs.json";

type Program = {
  id: number;
  title: string;
  image: string;
};

const STEP = 3;

export default function Programs() {
  const [items, setItems] = useState<Program[]>([]);
  const [index, setIndex] = useState(STEP);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef<HTMLDivElement | null>(null);

  // initial load
  useEffect(() => {
    setItems(programsData.slice(0, STEP));
  }, []);

  // load more function
  const loadMore = () => {
    if (loading || !hasMore) return;

    setLoading(true);

    setTimeout(() => {
      const next = programsData.slice(0, index + STEP);
      setItems(next);
      setIndex((prev) => prev + STEP);

      if (next.length >= programsData.length) {
        setHasMore(false);
      }

      setLoading(false);
    }, 500); // имитация API
  };

  // intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [index, loading, hasMore]);

  return (
    <div>
      {/* GRID */}
    <div className="grid md:grid-cols-3 gap-8 p-8">
  {items.map((p, i) => (
    <div
      key={p.id}
      className="group relative rounded-2xl overflow-hidden bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:scale-105 transition duration-300"
      style={{
        animation: `fadeUp 0.5s ease forwards`,
        animationDelay: `${i * 0.1}s`,
      }}
    >
      <img
        src={p.image}
        className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold text-white">{p.title}</h2>
        <p className="text-sm text-gray-300">Fitness Program</p>
      </div>
    </div>
  ))}
</div>

      {/* LOADING */}
      {loading && (
        <p className="text-center py-4 text-gray-500">
          Loading more...
        </p>
      )}

      {/* END MESSAGE */}
      {!hasMore && (
        <p className="text-center py-4 text-gray-400">
          No more programs 💪
        </p>
      )}

      {/* TRIGGER */}
      <div ref={loaderRef} className="h-10"></div>
    </div>
  );
}