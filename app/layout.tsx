import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agent Reklam ? Meble ogrodowe",
  description: "Generuj skuteczne reklamy dla stolarki mebli ogrodowych.",
  metadataBase: new URL("https://agentic-dd0c6db8.vercel.app"),
  openGraph: {
    title: "Agent Reklam ? Meble ogrodowe",
    description: "Generuj skuteczne reklamy dla stolarki mebli ogrodowych.",
    type: "website",
    url: "https://agentic-dd0c6db8.vercel.app",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <div className="container py-10">
          <header className="mb-8 flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Agent tworzenia reklam ? stolarka mebli ogrodowych</h1>
            <a className="btn-secondary px-3 py-2 text-sm" href="https://github.com/Design-Arena-Gens/agentic-dd0c6db8" target="_blank" rel="noreferrer">GitHub</a>
          </header>
          {children}
          <footer className="mt-10 text-center text-xs text-neutral-400">? {new Date().getFullYear()} Agent Reklam ? Wsparcie kampanii dla mebli ogrodowych</footer>
        </div>
      </body>
    </html>
  );
}
