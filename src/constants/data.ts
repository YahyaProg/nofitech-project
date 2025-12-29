import { NavItem } from '@/types';

export type Product = {
  photo_url: string;
  name: string;
  description: string;
  created_at: string;
  price: number;
  id: number;
  category: string;
  updated_at: string;
};

//Info: The following data is used for the sidebar navigation and Cmd K bar.
export const navItems: NavItem[] = [
  {
    title: 'داشبورد',
    url: '/dashboard/overview',
    icon: 'dashboard',
    isActive: false,
    shortcut: ['d', 'd'],
    items: [] // Empty array as there are no child items for Dashboard
  },
   {
    title: 'کاربران',
    url: '/users',
    icon: 'users',
    isActive: false,
    shortcut: ['d', 'd'],
    items: [] // Empty array as there are no child items for Dashboard
  },
  {
    title: 'گزارش فعالیت',
    url: '/activity-log',
    icon: 'activity',
    shortcut: ['p', 'p'],
    isActive: false,
    items: [] // No child items
  },
   {
    title: 'خروج',
    url: '/auth/sign-in',
    icon: 'exit',
    shortcut: ['p', 'p'],
    isActive: false,
    items: [] // No child items
  },
  
];
