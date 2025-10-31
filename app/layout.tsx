import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ClickSpark from "@/components/ClickSpark";

export const metadata: Metadata = {
  title: "Portfolio - Ruzzuu",
  description: "Creative designer and developer portfolio with interactive 3D experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ClickSpark
          sparkColor="#fff"
          sparkSize={12}
          sparkRadius={25}
          sparkCount={8}
          duration={400}
        >
          <Navbar />
          {children}
        </ClickSpark>
      </body>
    </html>
  );
}
