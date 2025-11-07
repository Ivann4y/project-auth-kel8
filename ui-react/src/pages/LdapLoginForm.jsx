import { useState } from "react";
import { loginUser } from "../services/authServices";

export default function LdapLoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const result = await loginUser(username, password, "ldap");
    if (!result.success) {
      setError(result.message);
    } else {
      alert("Login LDAP berhasil ✅");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h4>LDAP Authentication</h4>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login with LDAP</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
}
