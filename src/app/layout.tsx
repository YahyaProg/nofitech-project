
import { NuqsAdapter } from "nuqs/adapters/next/app";
import ThemeProvider from "@/providers/theme-provider";
import Providers from "@/providers/global-providers";
import "@/app/globals.css";
import { Toaster } from "react-hot-toast";
import { cookies } from "next/headers";
import { fontVariables } from "@/lib/font";
import type { Viewport } from "next";
import "./theme.css";
import { cn } from "@/lib/utils";

import NextTopLoader from "nextjs-toploader";
const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
};


export const viewport: Viewport = {
  themeColor: META_THEME_COLORS.light,
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const activeThemeValue = cookieStore.get("active_theme")?.value;
  const isScaled = activeThemeValue?.endsWith("-scaled");

  return (
    <>
      <html dir="" lang="en" suppressHydrationWarning>
        <head>
          <base href="/" />
          <script
            dangerouslySetInnerHTML={{
              __html: `
              try {
                if (localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.dark}')
                }
              } catch (_) {}
            `,
            }}
          />
        </head>
        <body
          className={cn(
            "bg-background overflow-hidden overscroll-none font-sans antialiased",
            activeThemeValue ? `theme-${activeThemeValue}` : "",
            isScaled ? "theme-scaled" : "",
            fontVariables
          )}
        >
          <Toaster position="bottom-left" />
          <NuqsAdapter>
            <NextTopLoader color="var(--primary)" showSpinner={false} />
            <Providers activeThemeValue={activeThemeValue as string}>
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
                enableColorScheme
              >
                {children}
              </ThemeProvider>
            </Providers>
          </NuqsAdapter>
        </body>
      </html>
    </>
  );
}
