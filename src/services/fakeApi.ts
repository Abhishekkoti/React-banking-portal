type Role = "customer" | "admin";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

let accounts = [
  { id: "CHK-1042", type: "Checking", balance: 8421.33, currency: "USD" },
  { id: "SAV-8891", type: "Savings", balance: 23110.0, currency: "USD" },
  { id: "CRD-2201", type: "Credit Card", balance: -412.25, currency: "USD" }
];

let tx = [
  { id: "T1001", date: "2026-01-30", desc: "Payroll Deposit", amount: 3200.0, category: "Income" },
  { id: "T1002", date: "2026-01-31", desc: "Whole Foods", amount: -86.42, category: "Groceries" },
  { id: "T1003", date: "2026-02-01", desc: "Con Edison", amount: -120.11, category: "Utilities" },
  { id: "T1004", date: "2026-02-02", desc: "Uber", amount: -18.75, category: "Transport" },
  { id: "T1005", date: "2026-02-02", desc: "Interest Credit", amount: 4.21, category: "Income" }
];


export const fakeApi = {
  async login(email: string, password: string): Promise<{ role: Role }> {
    await wait(450);
    if (!email.includes("@") || password.length < 4) throw new Error("Invalid credentials");
    const role: Role = email.toLowerCase().includes("admin") ? "admin" : "customer";
    return { role };
  },

  async verifyOtp(otp: string): Promise<{ ok: boolean }> {
    await wait(350);
    return { ok: otp === "123456" };
  },

  async getAccounts() {
    await wait(400);
    return accounts;
  },

  async getTransactions() {
    await wait(450);
    return tx;
  },

  async transferFunds(payload: { fromId: string; to: string; amount: number; memo?: string }) {
    await wait(600);
  
    if (payload.amount <= 0) throw new Error("Amount must be greater than 0");
  
    const from = accounts.find((a) => a.id === payload.fromId);
    if (!from) throw new Error("Source account not found");
  
    if (from.balance < payload.amount) throw new Error("Insufficient funds");
  
    // 1) Update balance
    from.balance = Number((from.balance - payload.amount).toFixed(2));
  
    // 2) Add new transaction (newest first)
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
  
    const newTx = {
      id: `T${Math.floor(Math.random() * 90000 + 10000)}`,
      date: `${yyyy}-${mm}-${dd}`,
      desc: `Transfer to ${payload.to}${payload.memo ? ` • ${payload.memo}` : ""}`,
      amount: -payload.amount,
      category: "Transfer"
    };
  
    tx = [newTx, ...tx];
  
    return { ok: true, reference: `TRX-${Math.floor(Math.random() * 900000 + 100000)}` };
  }
  
};
