import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_Georgian } from "next/font/google";
import "./globals.css";
import AppSideBar from "@/components/AppSideBar";
import Navbar from "@/components/Navbar";

const notoSansGeorgian = Noto_Sans_Georgian({
  variable: "--font-sans",
  subsets: ["georgian", "latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ადმინ პანელი",
  description: "მართვის პანელი",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ka"
      className={`${notoSansGeorgian.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex ">
        <AppSideBar />
        <main className="w-full">
          <Navbar />
          <div className="px-4"> {children}</div>
        </main>
      </body>
    </html>
  );
}
