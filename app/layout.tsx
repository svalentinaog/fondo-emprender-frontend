import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";

import { I18nProvider } from "@providers/I18nProvider";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fondo Emprender",
  description: "Portal de emprendimiento",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="es" className={workSans.variable}>
      <body className="antialiased font-sans">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
};

export default RootLayout;
