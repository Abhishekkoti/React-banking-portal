import { useMemo, useState } from "react";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, qk } from "../../services/queries";

const schema = z.object({
  fromId: z.string().min(1, "Select a source account"),
  to: z.string().min(4, "Enter beneficiary / external account"),
  amount: z.number().positive("Amount must be > 0"),
  memo: z.string().max(120).optional(),
});

export default function Transfer() {
  const queryClient = useQueryClient();

  const { data: accounts } = useQuery({
    queryKey: qk.accounts,
    queryFn: api.getAccounts,
  });

  const [fromId, setFromId] = useState("");
  const [to, setTo] = useState("EXT-88990011");
  const [amount, setAmount] = useState("125");
  const [memo, setMemo] = useState("Rent");
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const accountOptions = useMemo(() => accounts ?? [], [accounts]);

  const m = useMutation({
    mutationFn: api.transferFunds,

    // ✅ IMPORTANT: refresh cached queries after transfer
    onSuccess: async (res) => {
      setSuccessRef(res.reference);

      // refresh Transactions + Dashboard balances
      await queryClient.invalidateQueries({ queryKey: qk.transactions });
      await queryClient.invalidateQueries({ queryKey: qk.accounts });
    },

    onError: (err: any) => {
      setError(err?.message ?? "Transfer failed");
    },
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessRef(null);

    const amt = Number(amount);
    const parsed = schema.safeParse({ fromId, to, amount: amt, memo });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid transfer data");
      return;
    }

    m.mutate({ fromId, to, amount: amt, memo });
  };

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 720 }}>
      <h2 style={{ margin: 0 }}>Transfer Funds</h2>
      <p className="small" style={{ marginTop: -6 }}>
        Internal/external transfer flow with validation and backend-like mutation handling.
      </p>

      <div className="card">
        <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
          <div className="row">
            <div className="col">
              <label className="small">From</label>
              <select
                className="select"
                value={fromId}
                onChange={(e) => setFromId(e.target.value)}
              >
                <option value="">Select account</option>
                {accountOptions.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.type} ({a.id})
                  </option>
                ))}
              </select>
            </div>

            <div className="col">
              <label className="small">To (Beneficiary / External)</label>
              <input className="input" value={to} onChange={(e) => setTo(e.target.value)} />
            </div>
          </div>

          <div className="row">
            <div className="col">
              <label className="small">Amount</label>
              <input
                className="input"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div className="col">
              <label className="small">Memo (optional)</label>
              <input className="input" value={memo} onChange={(e) => setMemo(e.target.value)} />
            </div>
          </div>

          {error && <div className="error">{error}</div>}

          {successRef && (
            <div className="badge">
              ✅ Transfer submitted • Reference: <strong>{successRef}</strong>
            </div>
          )}

          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn" disabled={m.isPending}>
              {m.isPending ? "Processing..." : "Submit Transfer"}
            </button>

            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                setFromId("");
                setTo("EXT-88990011");
                setAmount("125");
                setMemo("Rent");
                setError(null);
                setSuccessRef(null);
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
