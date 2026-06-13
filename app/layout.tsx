import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ExamVault - Notes, Question Papers, and Important Questions",
  description: "Find previous year question papers, notes, study materials, and important questions for your university exams. A comprehensive educational content platform for students.",
  openGraph: {
    title: "ExamVault - Study Materials & Question Papers",
    description: "The best SEO-first platform to find all your university level question papers and quality notes.",
    url: "https://examvault.example.com",
    siteName: "ExamVault",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
