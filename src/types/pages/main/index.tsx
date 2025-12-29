export interface ICustomerListFiter {
  sort?: { name: string; type: "asc" | "desc" };
  pageNumber: number;
  prepage: number;
  email?: string;
  status?: string;
  amount?: number;
}
