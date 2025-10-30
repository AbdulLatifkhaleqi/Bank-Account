import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Sidebar from "../components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Bank Account",
  description: "Bank Account use next js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="w-full grid max-lg:flex-col max-lg:flex max-lg:w-full  grid-cols-[auto_1fr]">
          <div className="w-full ">
            <Sidebar />
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
