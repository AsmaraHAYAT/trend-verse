"use client";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-pink-600 mb-4">About Chicora</h2>
      <p className="text-lg mb-6">
        Chicora is a modern fashion hub that blends style, comfort, and creativity.
        Our mission is to inspire people to embrace confidence through fashion.
      </p>
      <img
        src="fashion.jpg"
        alt="Fashion team"
        className="rounded-2xl shadow-md mx-auto max-w-lg"
      />
    </div>
  );
}
