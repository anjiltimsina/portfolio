import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anjil Timsina — AI/ML Builder & Backend Developer",
  description:
    "I build AI-powered backend systems using LLMs, machine learning, computer vision, and FastAPI — transforming AI models into production-ready applications for healthcare, automation, and real-world problem solving.",
  metadataBase: new URL("https://anjiltimsina.dev"),
  openGraph: {
    title: "Anjil Timsina — AI/ML Builder & Backend Developer",
    description:
      "AI-powered backend systems using LLMs, machine learning, computer vision, and FastAPI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-base text-ink font-body">
        {children}
      </body>
    </html>
  );
}
