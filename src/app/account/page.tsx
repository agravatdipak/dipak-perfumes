"use client";

import Link from "next/link";

export default function AccountPage() {
  const field = "w-full border border-obsidian/20 px-4 py-3 bg-transparent outline-none focus:border-obsidian text-sm";
  return (
    <div className="wrap section !pt-16 max-w-sm">
      <p className="eyebrow mb-3">Account</p>
      <h1 className="serif text-5xl mb-8">Sign in</h1>
      <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
        <input type="email" placeholder="Email" className={field} />
        <input type="password" placeholder="Password" className={field} />
        <button className="btn btn-solid mt-2">Sign in</button>
      </form>
      <p className="text-sm text-stone mt-5">
        New here? <Link href="/shop" className="text-obsidian underline">Start shopping</Link>
      </p>
      <p className="text-xs text-stone mt-4">Accounts require a backend — this is a UI placeholder for the frontend-first phase.</p>
    </div>
  );
}
