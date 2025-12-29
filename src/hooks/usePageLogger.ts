import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useActivityStore } from '@/store';

export default function usePageLogger(userId: string) {
  const pathname = usePathname();
  const addPageVisit = useActivityStore(state => state.addPageVisit);

  useEffect(() => {
    if (!userId) return;
    addPageVisit(userId, pathname);
  }, [pathname]);
}