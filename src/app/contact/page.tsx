"use client";

export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-pink-600 mb-4">Get in Touch</h2>
      <p className="text-lg mb-6">
        Have questions or collaboration ideas? Reach out to us!
      </p>
      <form className="flex flex-col space-y-4">
        <input
          type="text"
          placeholder="your name"
          className="border p-2 rounded-md"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 rounded-md"
        />
        <textarea
          placeholder="Your Message"
          className="border p-2 rounded-md"
          rows={4}
        />
        <button
          type="submit"
          className="bg-pink-600 text-white p-2 rounded-md hover:bg-pink-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
