import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import LayoutSidebar from "@/components/layout/LayoutSidebar";
import MainMenu from "@/components/layout/MainMenu";
import { getLatestVersion } from "@/lib/src/versions";
import { redirect } from "next/navigation";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Use Search Query",
  description: "use-search-query is a library designed specifically to work with Next.js. I developed this library as a hobby project because I frequently use search params in my own projects and found myself writing different functions for each one. I hope it simplifies your work just as it has simplified mine. use-search-query is extremely ideal and easy to use for the dynamic filtering we often need on pages like filtering pages. Its distinguishing feature from other libraries is its ease and speed of use. You can easily utilize use-search-query to its full potential by reading the documentation or examining the example projects.",
  keywords: ['next.js', 'next js', 'search params', 'search query', 'next.js search params', 'next.js search query'],
  authors: {
    name: 'FlyingTurkman',
    url: 'https://github.com/FlyingTurkman'
  }
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body
      className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}
      >
        <TooltipProvider>
          <SidebarProvider>
            <LayoutSidebar/>
            <div
            className="flex flex-row items-start w-full"
            >
              <SidebarTrigger
              className="sticky top-0"
              />
              <div
              className="flex flex-col w-full"
              >
                <MainMenu/>
                {children}
              </div>
            </div>
            
          </SidebarProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
