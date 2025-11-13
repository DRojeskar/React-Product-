
import { useState } from "react";
import { loginAdmin } from "../api/client";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const res = await loginAdmin(email, password);
    if (res.token) {
      localStorage.setItem("token", res.token);
      navigate("/admin");
    } else {
      setErr(res.message || "Login failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin login</h2>
      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 320 }}>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {err && <div style={{ color: "red" }}>{err}</div>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
