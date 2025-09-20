import "./globals.css";
import React from "react";

export const metadata = {
  title: "Sunset Glow Project",
  description: "Ultra Unique Sunset Gradient Theme Project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🌅 Sunset Glow Project</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Sunset Glow Project | Made with Love ❤</footer>
      </body>
    </html>
  );
}
