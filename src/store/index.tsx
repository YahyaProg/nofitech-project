import { create } from 'zustand';
import { STORAGE_KEYS } from '@/constants/storage-key';
type UserActivity = {
  logins: number;
  pageVisits: Record<string, number>;
  lastActions: Array<{ page: string; timestamp: number }>;
};

type ActivityStore = {
  activities: Record<string, UserActivity>; // کل کاربران
  initFromLocalStorage: () => void;
  addLogin: (email: string) => void;
  addPageVisit: (email: string, page: string) => void;
};

export const useActivityStore = create<ActivityStore>((set, get) => ({
  activities: {},
  
  initFromLocalStorage: () => {
    const data = localStorage.getItem(STORAGE_KEYS.USER_ACTIVITIES);
  
    if (data) {
      set({ activities: JSON.parse(data) });
    }
  },

  addLogin: (email) => {
    const activities = { ...get().activities };
    if (!activities[email]) {
      activities[email] = { logins: 0, pageVisits: {}, lastActions: [] };
    }
    activities[email].logins += 1;
    activities[email].lastActions.push({ page: 'login', timestamp: Date.now() });

    set({ activities });
    localStorage.setItem(STORAGE_KEYS.USER_ACTIVITIES, JSON.stringify(activities));
  },

  addPageVisit: (email, page) => {
    const activities = { ...get().activities };
    if (!activities[email]) {
      activities[email] = { logins: 0, pageVisits: {}, lastActions: [] };
    }
    activities[email].pageVisits[page] = (activities[email].pageVisits[page] || 0) + 1;
    activities[email].lastActions.push({ page, timestamp: Date.now() });

    set({ activities });
    localStorage.setItem(STORAGE_KEYS.USER_ACTIVITIES, JSON.stringify(activities));
  }
}));



