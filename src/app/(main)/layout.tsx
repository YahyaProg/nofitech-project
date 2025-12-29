// import KBar from '@/components/kbar';

import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';


import AppSidebar from '@/components/layouts/app-sidebar';
import Header from '@/components/layouts/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

const META_THEME_COLORS = {
  light: '#ffffff',
  dark: '#09090b'
};

export const metadata: Metadata = {
  title: 'Next Shadcn',
  description: 'Basic dashboard with Next.js and Shadcn'
};

export const viewport: Viewport = {
  themeColor: META_THEME_COLORS.light
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();

  const defaultOpen = cookieStore.get('sidebar_state')?.value === 'true';
  return (
    <>
  
        <SidebarProvider defaultOpen={defaultOpen}>
          <AppSidebar />
          <SidebarInset>
            <Header />
            {children}
          </SidebarInset>
        </SidebarProvider>

    </>
  );
}
