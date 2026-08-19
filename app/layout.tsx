import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MStudy Help Centre",
  description: "Help and troubleshooting for MStudy.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a className="brand" href="/">MStudy <span>Help</span></a>
          <nav>
            <a href="https://study.mplace.cc">Open MStudy</a>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <span>MStudy Help Centre</span>
          <a href="https://study.mplace.cc">Back to MStudy</a>
        </footer>
      </body>
    </html>
  );
}
