import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jb = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb", weight: ["400","500","700","800"] });

export const metadata: Metadata = {
  title: { default: "TopicScope — write what Google ranks and AI mentions", template: "%s · TopicScope" },
  description: "TopicScope covers the whole content lifecycle: discover buyer questions, track AI and search visibility, write the page, and monitor results.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={jb.variable}><body className="antialiased">{children}</body></html>);
}
