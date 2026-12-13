import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { ReactNode } from "react";

export const metadata = {
  title: "SRB STUDIOS — Premium Digital Agency",
  description: "Software Development & Digital Solutions Agency — Custom websites, web applications, and digital infrastructure for modern businesses.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-background text-foreground">
      <body className="bg-background text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}