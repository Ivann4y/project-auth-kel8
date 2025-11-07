export default function OauthLoginForm() {
  const handleOauthLogin = () => {
    // arahkan user ke Keycloak atau Google
    window.location.href = "http://192.168.56.101:8080/realms/trpl/protocol/openid-connect/auth?client_id=ui-react&response_type=code&redirect_uri=http://localhost:5173";
  };

  return (
    <div>
      <h4>OAuth2 Authentication</h4>
      <p>Login menggunakan Keycloak atau provider lain.</p>
      <button onClick={handleOauthLogin}>Login with Keycloak</button>
    </div>
  );
}
