import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "react-hot-toast";  

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Prashant Kumar | Portfolio",
  description: "Portfolio of Prashant Kumar — Web & App Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            duration: 4000,

            style: {
              background: "rgba(255, 255, 255, 0.45)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              color: "#1e3a8a",
              borderRadius: "14px",
              border: "1px solid rgba(147, 197, 253, 0.5)",
              boxShadow: "0 10px 30px rgba(59, 130, 246, 0.35)",
              padding: "14px 18px",
              fontWeight: 500,
            },

            success: {
              iconTheme: {
                primary: "#22c55e",
                secondary: "#ecfdf5",
              },
            },

            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#fee2e2",
              },
            },

            loading: {
              iconTheme: {
                primary: "#3b82f6",
                secondary: "#dbeafe",
              },
            },
          }}
        />  
      </body>
    </html>
  );
}
