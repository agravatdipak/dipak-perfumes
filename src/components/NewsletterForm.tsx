"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  if (done) return <p className="mt-8 serif text-2xl text-champagne-dark">Thank you — you're on the list.</p>;
  return (
    <form
      className="mt-8 flex max-w-md mx-auto border border-obsidian/20"
      onSubmit={(e) => { e.preventDefault(); setDone(true); }}
    >
      <input type="email" required placeholder="Your email address" className="flex-1 px-4 py-3.5 bg-transparent outline-none text-sm" />
      <button className="btn btn-solid !px-6">Subscribe</button>
    </form>
  );
}
