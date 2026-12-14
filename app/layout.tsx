import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import Nav from "./components/Nav";
import LenisProvider from "./components/LenisProvider";

export const metadata: Metadata = {
  title: "Anson Lam (Cheuk Yin) | Data Analytics and Quantitative Research",
  description: "Anson Lam is a Data Analytics Engineering Intern at Cartier and a Computer Science and Computational Finance student at City University of Hong Kong.",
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
