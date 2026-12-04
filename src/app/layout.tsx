import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Caribbean Juice Bar | Slow down, fuel up, enjoy the moment", description: "Fresh juices, smoothie bowls and Caribbean-inspired moments at Sandy Beach, Puteri Harbour, Johor." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
