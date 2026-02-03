import { useState } from "react";
import { useAuth } from "../../state/auth/AuthContext";

export default function Otp() {
  const { auth, verifyOtp } = useAuth();
  const [otp, setOtp] = useState("123456");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await verifyOtp(otp);
    } catch (err: any) {
      setError(err?.message ?? "OTP failed");
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: 520 }}>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Verify OTP</h2>
        <p className="small">
          We sent a code to: <strong>{auth.userEmail}</strong>
        </p>

        <form onSubmit={onVerify} style={{ display: "grid", gap: 12, marginTop: 14 }}>
          <div>
            <label className="small">One-time password</label>
            <input className="input" value={otp} onChange={(e) => setOtp(e.target.value)} />
          </div>

          {error && <div className="error">{error}</div>}

          <button className="btn" disabled={loading}>
            {loading ? "Verifying..." : "Verify"}
          </button>
        </form>
      </div>
    </div>
  );
}
