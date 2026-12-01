"use client";

export default function ContactPage() {
  const field = "w-full border border-obsidian/20 px-4 py-3 bg-transparent outline-none focus:border-obsidian text-sm";
  return (
    <div className="wrap section !pt-16 max-w-xl">
      <p className="eyebrow mb-3">Get in touch</p>
      <h1 className="serif text-5xl mb-6">Contact us</h1>
      <p className="text-stone mb-8 leading-relaxed">
        Questions about an order or a scent? Reach us on WhatsApp or email, or send a note below.
      </p>
      <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
        <input required placeholder="Name" className={field} />
        <input required type="email" placeholder="Email" className={field} />
        <textarea required placeholder="Message" rows={5} className={field} />
        <button className="btn btn-solid self-start mt-2">Send message</button>
      </form>
      <p className="text-xs text-stone mt-4">Form is a demo — wire to your email/WhatsApp before launch.</p>
    </div>
  );
}
