"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import { photos } from "./ImageBox";

const slides = [
  { image: photos.crab, kicker: "Riverside Royal Pavilion", title: "Welcome back, Se Panha", text: "Here is what is happening at the restaurant today." },
  { image: photos.amok, kicker: "Chef's signature", title: "Royal Fish Amok", text: "The most ordered dish this week, 64 sold." },
  { image: photos.pizza, kicker: "Western favourite", title: "Wood-Fired Pizza", text: "Fresh from the oven, 38 sold this week." },
  { image: photos.cocktail, kicker: "Events this month", title: "New Year's Eve Gala", text: "80 seats on the riverside veranda." },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [index, paused]);

  const go = (n: number) => setIndex((n + slides.length) % slides.length);

  return (
    <div
      className="group relative mb-8 h-56 overflow-hidden rounded-2xl bg-stone-900 shadow-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.title}
          src={s.image}
          alt={s.title}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            i === index ? "animate-kenburns opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/40 to-transparent" />

      <div key={index} className="animate-rise absolute inset-0 flex flex-col justify-center px-10 text-white">
        <p className="text-sm font-medium uppercase tracking-widest text-orange-300">{slides[index].kicker}</p>
        <h1 className="mt-1 text-5xl font-bold tracking-tight [font-family:var(--font-display),Georgia,serif]">
          {slides[index].title}
        </h1>
        <p className="mt-1 text-sm text-stone-200">{slides[index].text}</p>
      </div>

      <button
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition hover:bg-white/40 group-hover:opacity-100"
      >
        <Icon name="chevron" className="h-5 w-5 rotate-90" />
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition hover:bg-white/40 group-hover:opacity-100"
      >
        <Icon name="chevron" className="h-5 w-5 -rotate-90" />
      </button>

      <div className="absolute bottom-4 left-10 flex gap-2">
        {slides.map((s, i) => (
          <button
            key={s.title}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-orange-400" : "w-3 bg-white/50 hover:bg-white/80"}`}
          />
        ))}
      </div>
    </div>
  );
}
