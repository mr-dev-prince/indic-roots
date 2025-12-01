import { Geist, Geist_Mono } from "next/font/google";
import FloatingChatButton from "../components/FloatingChatButton";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Indic Roots",
  description: "The India's Heritage and Culture Platform",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}
        >
          <Header />
          <FloatingChatButton />
          {children}
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
