import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import { getQueryClient } from "@/rq/get-query-client";
import { getGroupsQueryOptions } from "@/rq/hooks/useGroups";
import { getIntegrationsQueryOptions } from "@/rq/hooks/useIntegrations";
import { getPlatformsQueryOptions } from "@/rq/hooks/usePlatforms";
import Providers from "@/rq/providers";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { AppSidebar } from "./components/sidebar/app-sidebar";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "InfinityCode",
  description: "AI powered apps integrations",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const queryClient = getQueryClient();

  await Promise.all([
    void queryClient.prefetchQuery(getPlatformsQueryOptions),
    void queryClient.prefetchQuery(getGroupsQueryOptions),
    void queryClient.prefetchQuery(getIntegrationsQueryOptions),
  ]);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} dark antialiased relative`}
      >
        <Providers>
          <HydrationBoundary state={dehydrate(queryClient)}>
            <SidebarProvider defaultOpen={true}>
              <AppSidebar collapsible="offcanvas" />
              <SidebarInset>
                <div className="w-full px-5 h-14 relative text-foreground flex items-center">
                  <h1 className="text-foreground text-2xl z-10">
                    <Link href="/" className="flex items-center gap-2">
                      InfinityCode<sup>®</sup>
                    </Link>
                  </h1>
                  <div className="absolute inset-0">
                    <Image
                      alt="Infinity Code"
                      src="/banner.jpg"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                {children}
              </SidebarInset>
              <Toaster position="top-right" />
            </SidebarProvider>
          </HydrationBoundary>
        </Providers>
      </body>
    </html>
  );
}
