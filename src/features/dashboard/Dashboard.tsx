import { useQuery } from "@tanstack/react-query";
import { api, qk } from "../../services/queries";

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function Dashboard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: qk.accounts,
    queryFn: api.getAccounts
  });

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h2 style={{ margin: 0 }}>Accounts Overview</h2>
      <p className="small" style={{ marginTop: -6 }}>
        Summary of balances across checking, savings, and credit products.
      </p>

      <div className="row">
        {isLoading && <div className="card col">Loading accounts...</div>}
        {isError && <div className="card col">Failed to load accounts.</div>}
        {data?.map((a) => (
          <div key={a.id} className="card col">
            <div className="small">{a.type}</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>
              {money(a.balance)}
            </div>
            <div className="small" style={{ marginTop: 8 }}>
              Account: <strong>{a.id}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
