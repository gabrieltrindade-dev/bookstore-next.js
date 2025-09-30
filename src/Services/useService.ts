let API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3333";
try {
  if (API_URL && API_URL.startsWith(":")) {
    API_URL = `http://localhost${API_URL}`;
  }
} catch (e) {
  API_URL = "http://localhost:3333";
}
console.log("Resolved API_URL:", API_URL);



function safeSetItem(key: string, value: string) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("Failed to write to localStorage", e);
    }
  }
}

function safeRemoveItem(key: string) {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn("Failed to remove from localStorage", e);
    }
  }
}

function safeSessionSet(key: string, value: string) {
  if (typeof window !== "undefined") {
    try {
      sessionStorage.setItem(key, value);
    } catch (e) {
      console.warn("Failed to write to sessionStorage", e);
    }
  }
}

function safeSessionRemove(key: string) {
  if (typeof window !== "undefined") {
    try {
      sessionStorage.removeItem(key);
    } catch (e) {
      console.warn("Failed to remove from sessionStorage", e);
    }
  }
}

export async function login(email: string, password: string) {
  try {
    console.log(`POST /api/proxy/sessions (proxying to ${API_URL}/sessions)`);
    const response = await fetch(`/api/proxy/sessions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const err: any = new Error('Request failed');
      err.response = { status: response.status, data };
      throw err;
    }
  const token = data?.token;
  console.log("Salvando token:", token);
  safeSetItem("token", token);
  safeSessionSet("session_logged_in", "1");
  return token;
  } catch (err: any) {
    if (err.response) {
      console.error("Login erro - response:", {
        url: err.config?.url,
        method: err.config?.method,
        status: err.response.status,
        data: err.response.data,
        headers: err.response.headers,
      });
    } else if (err.request) {
      console.error("Login erro - no response received. Possible CORS or network issue:", {
        url: err.config?.url,
        method: err.config?.method,
        request: err.request,
        message: err.message,
      });
    } else {
      console.error("Login erro - setup:", err.message || err);
    }

    const message = err?.response?.data?.message || err?.response?.data || err?.message || "Erro ao conectar ao servidor";
    throw new Error(String(message));
  }
}

export function logout() {
  safeRemoveItem("token");
  safeSessionRemove("session_logged_in");
}

export function getToken() {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem("token");
  } catch (e) {
    console.warn("Failed to read token from localStorage", e);
    return null;
  }
}

export function isAuthenticated() {
  if (typeof window === "undefined") return false;
  const token = getToken();
  console.log("Token atual:", token);
  let sessionFlag = null;
  try {
    sessionFlag = sessionStorage.getItem("session_logged_in");
  } catch (e) {
    console.warn("Failed to read sessionStorage", e);
  }
  console.log("Session flag:", sessionFlag);
  return !!token && sessionFlag === "1";
}
