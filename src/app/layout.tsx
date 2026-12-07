import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "../components/cart-provider";
import { FloatingAdminLink } from "../components/floating-admin-link";
export const metadata: Metadata = { icons: { icon: "/caribbean-logo.jpg", shortcut: "/caribbean-logo.jpg", apple: "/caribbean-logo.jpg" }, title: "Caribbean Juice Bar | Slow down, fuel up, enjoy the moment", description: "Fresh juices, smoothie bowls and Caribbean-inspired moments at Sandy Beach, Puteri Harbour, Johor." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><CartProvider>{children}<FloatingAdminLink /></CartProvider></body></html>; }
