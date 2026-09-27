import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

export const metadata = {
  title: "NextPath — Монгол сурагчдад зориулсан боломжийн платформ",
  description:
    "Судалгаа, тэтгэлэг, уралдаан, дадлага, хөтөлбөр болон бусад боломжуудыг нэг дороос хайж олоорой.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
