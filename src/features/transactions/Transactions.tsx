import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api, qk } from "../../services/queries";

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function Transactions() {
  const { data, isLoading, isError } = useQuery({
    queryKey: qk.transactions,
    queryFn: api.getTransactions
  });

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    const set = new Set<string>();
    (data ?? []).forEach((t) => set.add(t.category));
    return ["all", ...Array.from(set)];
  }, [data]);

  const filtered = useMemo(() => {
    const base = data ?? [];
    return base.filter((t) => {
      const matchesQ =
        t.desc.toLowerCase().includes(q.toLowerCase()) ||
        t.id.toLowerCase().includes(q.toLowerCase());
      const matchesCat = category === "all" ? true : t.category === category;
      return matchesQ && matchesCat;
    });
  }, [data, q, category]);

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h2 style={{ margin: 0 }}>Transactions</h2>
          <p className="small" style={{ marginTop: 6 }}>
            Search, filter, and review activity.
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "end", flexWrap: "wrap" }}>
          <div style={{ minWidth: 220 }}>
            <label className="small">Search</label>
            <input
              className="input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. Uber"
            />
          </div>
          <div style={{ minWidth: 180 }}>
            <label className="small">Category</label>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === "all" ? "All" : c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        {isLoading && <div>Loading transactions...</div>}
        {isError && <div>Failed to load transactions.</div>}

        {!isLoading && !isError && (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th style={{ textAlign: "right" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>
                    <strong>{t.desc}</strong> <span className="small">({t.id})</span>
                  </td>
                  <td>{t.category}</td>
                  <td style={{ textAlign: "right", fontWeight: 700 }}>
                    {money(t.amount)}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="small">
                    No transactions match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
