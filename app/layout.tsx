import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Hanken_Grotesk({ subsets: ["latin"] });

const description =
  "I’m Alfie, a software engineer in Sydney. I love building agents and interfaces that are intuitive to use, and tinkering with motion design.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alfiechen.dev"),
  title: { default: "Alfie Chen", template: "%s, Alfie Chen" },
  description,
  openGraph: { title: "Alfie Chen", description, siteName: "Alfie Chen", type: "website" },
};

export const viewport: Viewport = { colorScheme: "light dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${sans.className} antialiased`}>
      <body className="text-[1.0625rem] leading-[1.6]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-10 focus:bg-paper focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
