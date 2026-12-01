"use client";

import { useState } from "react";
import { PRODUCTS, type Product, type Family, type Occasion, type Season } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

type Q = {
  key: string;
  q: string;
  options: { label: string; families?: Family[]; occasion?: Occasion; season?: Season; intensity?: number }[];
};

const QUESTIONS: Q[] = [
  { key: "profile", q: "Which direction speaks to you most?", options: [
    { label: "Fresh & citrusy", families: ["Fresh", "Citrus"] },
    { label: "Warm & sweet", families: ["Amber", "Oriental"] },
    { label: "Woody & dry", families: ["Woody", "Oud"] },
    { label: "Floral & soft", families: ["Floral", "Musk"] },
    { label: "Spicy & bold", families: ["Spicy", "Oriental"] },
  ]},
  { key: "occasion", q: "When will you wear it most?", options: [
    { label: "Daily wear", occasion: "Daily" },
    { label: "Office", occasion: "Office" },
    { label: "Evening", occasion: "Evening" },
    { label: "Special occasions", occasion: "Special" },
    { label: "Date night", occasion: "Date Night" },
  ]},
  { key: "strength", q: "Do you prefer subtle or strong?", options: [
    { label: "Subtle & close to skin", intensity: 2 },
    { label: "Balanced", intensity: 3 },
    { label: "Strong projection", intensity: 5 },
  ]},
  { key: "season", q: "Which season are you shopping for?", options: [
    { label: "Spring", season: "Spring" },
    { label: "Summer", season: "Summer" },
    { label: "Autumn", season: "Autumn" },
    { label: "Winter", season: "Winter" },
  ]},
  { key: "mood", q: "Pick a mood.", options: [
    { label: "Clean & effortless", families: ["Fresh", "Citrus", "Musk"] },
    { label: "Sensual & magnetic", families: ["Oud", "Amber", "Oriental"] },
    { label: "Elegant & refined", families: ["Woody", "Floral"] },
  ]},
  { key: "gender", q: "Finally — who is it for?", options: [
    { label: "For her", families: ["Floral", "Musk"] },
    { label: "For him", families: ["Woody", "Spicy"] },
    { label: "Unisex, surprise me", families: [] },
  ]},
];

function score(p: Product, answers: (Q["options"][0])[]) {
  let s = 0;
  for (const a of answers) {
    if (a.families?.length) for (const f of a.families) if (p.family === f || p.secondaryFamilies.includes(f)) s += f === p.family ? 3 : 1.5;
    if (a.occasion && p.occasions.includes(a.occasion)) s += 2;
    if (a.season && p.seasons.includes(a.season)) s += 2;
    if (a.intensity) s += 2 - Math.abs(p.intensity - a.intensity) * 0.6;
  }
  return s;
}

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(Q["options"][0])[]>([]);

  const pick = (opt: Q["options"][0]) => {
    const next = [...answers];
    next[step] = opt;
    setAnswers(next);
    setStep((s) => s + 1);
  };

  const done = step >= QUESTIONS.length;
  const recs = done
    ? [...PRODUCTS].map((p) => ({ p, s: score(p, answers) })).sort((a, b) => b.s - a.s).slice(0, 3).map((r) => r.p)
    : [];

  if (done) {
    return (
      <div className="wrap section !pt-16">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">Your matches</p>
          <h1 className="serif text-5xl md:text-6xl">Composed for you</h1>
          <p className="text-stone mt-4 max-w-md mx-auto">Based on your answers, these three fragrances suit your taste best.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-12 max-w-4xl mx-auto">
          {recs.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
        <div className="text-center mt-12">
          <button onClick={() => { setStep(0); setAnswers([]); }} className="btn btn-outline">Retake the quiz</button>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[step];
  return (
    <div className="min-h-[80vh] grid place-items-center bg-obsidian text-ivory">
      <div className="wrap max-w-2xl text-center py-20">
        <p className="eyebrow mb-6">Question {step + 1} of {QUESTIONS.length}</p>
        <div className="h-0.5 bg-ivory/15 mb-10 max-w-xs mx-auto">
          <div className="h-full bg-champagne transition-all duration-500" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
        </div>
        <h1 className="serif text-4xl md:text-5xl mb-10 leading-tight">{q.q}</h1>
        <div className="flex flex-col gap-3 max-w-md mx-auto">
          {q.options.map((o) => (
            <button key={o.label} onClick={() => pick(o)}
              className="border border-ivory/20 py-4 px-6 hover:bg-champagne hover:text-obsidian hover:border-champagne transition-colors text-sm tracking-wide">
              {o.label}
            </button>
          ))}
        </div>
        {step > 0 && (
          <button onClick={() => setStep((s) => s - 1)} className="mt-8 text-xs tracking-[0.2em] uppercase text-stone hover:text-ivory">← Back</button>
        )}
      </div>
    </div>
  );
}
