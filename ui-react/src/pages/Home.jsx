import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <div className="card">
        <h1>🌐 Selamat Datang</h1>
        <p>
          Sistem Login <b>SSO & OAuth2</b> (React + .NET + Keycloak)
        </p>
        <Link to="/login">
          <button>Masuk ke Halaman Login</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
