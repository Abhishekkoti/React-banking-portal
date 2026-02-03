import { fakeApi } from "./fakeApi";

export const qk = {
  accounts: ["accounts"] as const,
  transactions: ["transactions"] as const
};

export const api = {
  getAccounts: () => fakeApi.getAccounts(),
  getTransactions: () => fakeApi.getTransactions(),
  transferFunds: (payload: { fromId: string; to: string; amount: number; memo?: string }) =>
    fakeApi.transferFunds(payload)
};
