import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PASSKEY // Generador de Contraseñas",
  description:
    "Generador de contraseñas seguro. 100% client-side con crypto.getRandomValues. Sin telemetría, sin almacenamiento.",
};

// Runs before first paint: overrides the default 'dark' class only if
// the user previously chose light mode.
const antiFlashScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark')}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${jetbrainsMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/*
         * beforeInteractive runs before any Next.js/React JS, so the dark
         * class is already correct before the browser paints anything.
         */}
        <Script id="theme-init" strategy="beforeInteractive">
          {antiFlashScript}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
