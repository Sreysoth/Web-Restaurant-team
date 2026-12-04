const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
export const API_BASE_URL = (configuredApiUrl || "/api").replace(/\/$/, "");
export const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set("Accept", "application/json");
  const token = localStorage.getItem("auth_token");
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(`${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`, { ...options, headers });
  const contentType = response.headers.get("content-type") || "";
  const body = contentType.includes("application/json") ? await response.json() : await response.text();

  if (!response.ok) {
    const validation = body?.errors ? Object.values(body.errors).flat().join(" ") : "";
    const apiMessage = typeof body?.message === "string" ? body.message : "";
    const apiError = typeof body?.error === "string" ? body.error : body?.error?.message;
    throw new Error(validation || apiMessage || apiError || `Request failed (${response.status})`);
  }
  return body;
}

export const jsonOptions = (method, data) => ({
  method,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: JSON.stringify(data),
});

export const getList = (body) => Array.isArray(body) ? body : (body?.data || []);
export const getEntity = (body, key) => body?.[key] ?? body?.data?.[key] ?? body?.data ?? body;
