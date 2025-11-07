import { useState } from "react";
import { loginUser } from "../services/authServices";
import { Link } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const result = await loginUser(username, password);
    setMessage(result.message);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🔐 Login ke Sistem</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>

        {message && <p className="message">{message}</p>}

        <Link to="/">
          <p style={{ marginTop: "10px", color: "#636e72", fontSize: "14px" }}>
            ⬅ Kembali ke Home
          </p>
        </Link>
      </div>
    </div>
  );
}

export default Login;
