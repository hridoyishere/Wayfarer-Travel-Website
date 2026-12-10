export type AuthUser = {
  id?: string;
  name: string;
  email: string;
  phone?: string;
};

export type StoredAuth = {
  token: string;
  user: AuthUser;
};

export const AUTH_STORAGE_KEY = "wayfarer-auth";
export const AUTH_CHANGE_EVENT = "wayfarer-auth-change";

export function readStoredAuth(): StoredAuth | null {
  try {
    const stored = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) return null;

    const value: unknown = JSON.parse(stored);
    if (
      typeof value === "object" &&
      value !== null &&
      "token" in value &&
      typeof value.token === "string" &&
      "user" in value &&
      typeof value.user === "object" &&
      value.user !== null &&
      "name" in value.user &&
      typeof value.user.name === "string" &&
      "email" in value.user &&
      typeof value.user.email === "string"
    ) {
      return {
        token: value.token,
        user: {
          id: "id" in value.user && (typeof value.user.id === "string" || typeof value.user.id === "number")
            ? String(value.user.id)
            : undefined,
          name: value.user.name,
          email: value.user.email,
          phone: "phone" in value.user && typeof value.user.phone === "string" ? value.user.phone : undefined,
        },
      };
    }

    console.error("Stored Wayfarer account data is invalid.");
  } catch (error) {
    console.error("Could not read stored Wayfarer account data.", error);
  }

  return null;
}

export function saveStoredAuth(auth: StoredAuth) {
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function clearStoredAuth() {
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}
