const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const TOKEN_KEY = "greenplan_token";

export function getToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token) {
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
  } catch {}
}

export function clearToken() {
  try {
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {}
}

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, "Non riesco a contattare il server. È acceso?");
  }

  if (res.status === 204) return null;

  let data = null;
  try {
    data = await res.json();
  } catch {}

  if (!res.ok) {
    if (res.status === 401 && auth) {
      clearToken();
      window.dispatchEvent(new Event("greenplan:unauthorized"));
    }
    const detail = data?.detail;
    let message = "Qualcosa è andato storto";
    if (typeof detail === "string") message = detail;
    else if (res.status === 422) {
      // Se il backend spiega il problema (es. password o email non valide) lo mostriamo.
      const msg = Array.isArray(detail) ? detail[0]?.msg : null;
      message =
        typeof msg === "string" && msg.startsWith("Value error, ")
          ? msg.slice("Value error, ".length)
          : "Controlla i dati inseriti";
    } else if (res.status === 503) message = "Il servizio non è disponibile, riprova tra poco";
    throw new ApiError(res.status, message);
  }

  return data;
}
