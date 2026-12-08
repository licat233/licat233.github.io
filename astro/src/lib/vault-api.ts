export const VAULT_API_ORIGIN = "https://vault-api.licat.xyz";

export class VaultApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "VaultApiError";
    this.status = status;
  }
}

export async function vaultRequest<T = Record<string, unknown>>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("X-Requested-With", "XMLHttpRequest");
  if (init.body && !(typeof FormData !== "undefined" && init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;
  try {
    response = await fetch(VAULT_API_ORIGIN + path, {
      ...init,
      headers,
      credentials: "include",
      cache: "no-store",
      redirect: "manual"
    });
  } catch {
    throw new VaultApiError("The secure account service is currently unavailable.", 503);
  }

  if (response.type === "opaqueredirect") {
    throw new VaultApiError("Sign in to continue.", 401);
  }

  const contentType = response.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw new VaultApiError("Sign in to continue.", response.status >= 400 ? response.status : 401);
  }

  const data = await response.json().catch(() => ({})) as { error?: string };
  if (!response.ok) {
    throw new VaultApiError(data.error || "The request could not be completed.", response.status);
  }
  return data as T;
}

export function vaultLoginUrl(returnTo = "/account/"): string {
  const safePath = returnTo.startsWith("/") && !returnTo.startsWith("//") && !returnTo.includes("\\\\")
    ? returnTo
    : "/account/";
  return VAULT_API_ORIGIN + "/login?next=" + encodeURIComponent(safePath);
}

export function vaultLogoutUrl(returnTo = "https://licat.xyz/account/"): string {
  return VAULT_API_ORIGIN + "/cdn-cgi/access/logout?returnTo=" + encodeURIComponent(returnTo);
}

export function vaultAssetUrl(id: string): string {
  return VAULT_API_ORIGIN + "/api/assets/" + encodeURIComponent(id);
}
