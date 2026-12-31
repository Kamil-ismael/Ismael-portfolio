import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import type { Language } from "./seo";
import type { ReactNode } from "react";

export default function Document({
  children,
  lang,
}: {
  children: ReactNode;
  lang: Language;
}) {
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
