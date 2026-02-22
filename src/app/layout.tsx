import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SecuClaw - All-Perspective Security Decisions",
  description: "Building the next-generation intelligent security operating system. Empowering individuals and organizations with comprehensive security decision-making capabilities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
