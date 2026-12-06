import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Flex } from "@once-ui-system/core";
import { ReactLenis } from "lenis/react";
import Providers from "@/components/providers";
import { JsonLd } from "@/content/json-ld";
import { getMetadata } from "@/lib/metadata";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = getMetadata();

export const viewport: Viewport = {
	colorScheme: "light",
	themeColor: "#f5f4f3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", dmSans.variable)}
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} overflow-x-hidden antialiased`}
      >
        <ReactLenis root>
          <JsonLd />
          <main>
            <Providers>
              <Flex
                fillWidth
                fillHeight
                className="bg-accent"
                horizontal="center"
                vertical="start"
              >
                {children}
              </Flex>
            </Providers>{" "}
          </main>
        </ReactLenis>
      </body>
    </html>
  );
}
