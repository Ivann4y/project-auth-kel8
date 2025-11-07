export async function loginUser(username, password, mode) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const endpoint = mode === "ldap" ? "auth/login" : "auth/oauth";

  try {
    const response = await fetch(`${baseUrl}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    if (!response.ok) return { success: false, message: data.message };
    return { success: true, message: data.message, token: data.token };
  } catch (error) {
    return { success: false, message: "Network error" };
  }
}
