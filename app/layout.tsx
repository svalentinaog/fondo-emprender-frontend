import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";

import { I18nProvider } from "@/src/providers/I18nProvider";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fondo Emprender",
  description: "Portal de emprendimiento",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${workSans.variable} antialiased font-sans`}>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
