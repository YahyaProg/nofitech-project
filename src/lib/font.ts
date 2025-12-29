import { Inter, Mulish, Noto_Sans_Mono } from 'next/font/google';
import { cn } from '@/lib/utils';

// فونت Inter
const fontInter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
});

// فونت Mulish
const fontMulish = Mulish({
  subsets: ['latin'],
  variable: '--font-mullish'
});

// فونت Noto Sans Mono
const fontNotoMono = Noto_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-noto-mono'
});

// ترکیب تمام فونت‌ها
export const fontVariables = cn(
  fontInter.variable,
  fontMulish.variable,
  fontNotoMono.variable
);
