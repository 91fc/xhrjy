import type { Metadata } from "next";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export const metadata: Metadata = {
  title: {
    default: "小黄仁学业规划研究中心｜高考志愿填报与生涯规划一对一指导",
    template: "%s｜小黄仁学业规划研究中心",
  },
  description: "小黄仁学业规划研究中心成立于2012年，提供高考志愿填报、高中生涯规划、新高考选科规划、大学学业咨询等一对一个性化服务。",
  metadataBase: new URL("https://www.xhrjy.cn"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
