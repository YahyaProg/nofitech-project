"use client";

import { useActivityStore } from "@/store";
import { ActivityTable } from "@/components/activity-table";
import { useEffect, useState } from "react";

export default function ActivityLogs() {
  const activitiesStore = useActivityStore(state => state.activities);
  const [data, setData] = useState<typeof activitiesStore>({});

  // sync localStorage / zustand
  useEffect(() => {
    const stored = localStorage.getItem("user_activities");
    if (stored) {
      setData(JSON.parse(stored));
    } else {
      setData(activitiesStore);
    }
  }, [activitiesStore]);

  return (
    <div className="p-6">
      
      <ActivityTable data={data} itemsPerPage={5} />
    </div>
  );
}