import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEFENZA Doors & Windows | Hyderabad · Gachibowli Showroom",
  description:
    "Discover premium steel doors and windows from KINZA and FUSIM, available at DEFENZA DOORS & WINDOWS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#120d0e] text-white font-sans selection:bg-[#c41e2e] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
