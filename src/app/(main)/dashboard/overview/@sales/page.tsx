import { RecentSales } from '@/components/pages/dashboard/overview/recent-sales';
import { delay } from '@/constants/mock-api';


export default async function Sales() {
  await delay(3000);
  return <RecentSales />;
}
