"use client";

import { useEffect, useState } from "react";

export default function CTA() {
  const [variant, setVariant] = useState<"A" | "B">("A");

  useEffect(() => {
    setVariant(Math.random() > 0.5 ? "A" : "B");
  }, []);

  const handleClick = () => {
    console.log(`CTA clicked: Variant ${variant}`);
  };

  return (
    <section className="text-center py-24">
      <h2 className="text-3xl font-bold">
        Start optimizing today
      </h2>

      <button
        onClick={handleClick}
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
      >
        {variant === "A" ? "Start Free Trial" : "Get Started in Seconds"}
      </button>
    </section>
  );
}
