import type { Metadata } from "next";
import "@/styles/globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "BARS — Boosted AI-Driven Refactoring System",
  description: "Hybrid Python Code Generator & Debugger",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="bottom-right" toastOptions={{ style: { background: "rgba(13,21,38,0.95)", border: "0.5px solid rgba(255,255,255,0.12)", color: "#f1f5f9", fontFamily: "DM Sans, sans-serif", fontSize: "13px" } }} />
      </body>
    </html>
  );
}
