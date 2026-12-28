import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { createMetadata } from "@/lib/metadata";
import { Main } from "./layout.client";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = createMetadata({
  title: {
    absolute: "Shanthan",
    template: "Shanthan | %s",
  },
  description: "My personal website.",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Main>{children}</Main>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
