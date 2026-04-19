import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Nunito } from "next/font/google";

import "./globals.css";

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading"
});

const bodyFont = Nunito({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Plan de Apoyo | Biología Octavo",
  description:
    "App interactiva sobre la célula, la teoría celular y el microscopio para estudiantes de octavo grado."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
