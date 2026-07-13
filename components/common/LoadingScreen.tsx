"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050505]">

      <div className="text-center">

        <div className="mx-auto h-20 w-20 animate-spin rounded-full border-4 border-white/10 border-t-blue-500" />

        <h2 className="mt-8 text-3xl font-bold text-white">
          Muhammad Naveed
        </h2>

        <p className="mt-2 text-gray-400">
          SEO Specialist
        </p>

      </div>

    </div>
  );
}