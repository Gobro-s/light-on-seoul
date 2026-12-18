import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "@/shared/ui/tokens.css";
import "./globals.css";

const noto = Noto_Sans_KR({ weight: ["400", "700"], variable: "--font-noto", preload: false });

export const metadata: Metadata = { title: "Light On Seoul", description: "밤 골목의 셔터 작품과 문 연 가게" };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={noto.variable}>
      <body>{children}</body>
    </html>
  );
}
