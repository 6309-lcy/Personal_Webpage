import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import Nav from "./components/Nav";
import LenisProvider from "./components/LenisProvider";

export const metadata: Metadata = {
  title: "LAM Cheuk Yin, Anson",
  description: "Data & ML Engineer | Computer Science and Computational Finance at City University of Hong Kong. Building practical data products, dashboards, and predictive systems.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)] font-sans">
        <ThemeProvider>
          <LenisProvider>
            <Nav />
            {children}
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
