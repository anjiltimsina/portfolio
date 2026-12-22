import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anek-latin/wdth.css";
import "./globals.css";

const title = "Anjil Timsina, AI and backend developer";
const description =
  "Computer engineering student in Kathmandu building AI products and the backends behind them with Python, FastAPI, LangGraph and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-one-omega-o55ga920tr.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    images: ["/images/anjil__.jpeg"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
