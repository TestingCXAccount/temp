import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const display = Fraunces({ variable: "--font-display", subsets: ["latin"] });
const sans = Inter({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Your Name — Portfolio",
  description: "Designer & developer crafting calm, nature-inspired digital experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} antialiased scroll-smooth`}>
      <head>
        <script type="module" src="https://app.consentx.io/api/r6PNkO7Nm4/embed.js"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
