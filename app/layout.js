import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navber from "@/components/navbers";
import connectMongo from "@/servises/mongodb";
import AuthProvider from "./providers/authProvider";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Eventry - Home",
  description: "A single entry to connected to all the online events from the globe.",
};

export default async function RootLayout({ children }) {
  await connectMongo()
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
        <Navber />
        <main className="py-8">
        {children}
        </main>
        </AuthProvider>
      </body>
    </html>
  );
}
