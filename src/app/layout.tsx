import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Chicora - A Modern Fashion Hub",
  description: "Your destination for fashion, trends, and inspiration.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800">
        <header className="flex justify-between items-center p-4 shadow-md bg-pink-50">
          <h1 className="text-2xl font-bold text-pink-600">Chicora</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-pink-600">Home</Link>
            <Link href="/about" className="hover:text-pink-600">About</Link>
            <Link href="/contact" className="hover:text-pink-600">Contact</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="text-center py-4 bg-pink-50 mt-10 text-sm text-gray-500">
          © 2025 Chicora. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
