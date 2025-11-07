import { useState } from "react";
import LdapLoginForm from "./LdapLoginForm";
import OauthLoginForm from "./OauthLoginForm";
import "../App.css";

export default function Login() {
  const [activeTab, setActiveTab] = useState("ldap");

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="title">SSO Login Demo</h2>

        <div className="tabs">
          <button
            className={activeTab === "ldap" ? "active" : ""}
            onClick={() => setActiveTab("ldap")}
          >
            LDAP Login
          </button>
          <button
            className={activeTab === "oauth" ? "active" : ""}
            onClick={() => setActiveTab("oauth")}
          >
            OAuth Login
          </button>
        </div>

        {activeTab === "ldap" ? <LdapLoginForm /> : <OauthLoginForm />}
      </div>
    </div>
  );
}
