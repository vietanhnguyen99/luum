import type { Metadata, Viewport } from "next";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUUM Vietnam — Kiến trúc trần SMC nguyên sinh & Thiết bị HIMPEL Hàn Quốc",
  description:
    "Giải pháp cải tạo trần phòng tắm SMC nguyên sinh nhập khẩu Hàn Quốc kết hợp hệ thống thông gió & sưởi đa năng HIMPEL. Thi công gọn gàng trong 01 ngày tại Hà Nội.",
  keywords: [
    "LUUM",
    "trần SMC Hàn Quốc",
    "cải tạo phòng tắm Hà Nội",
    "HIMPEL Nova",
    "HIMPEL Zeroc",
    "quạt sưởi thông gió âm trần",
    "trần phòng tắm chống ẩm",
  ],
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#FAF9F6] text-[#111827] pb-20 md:pb-0">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
