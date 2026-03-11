export type StoredUser = {
  id: string;
  username: string;
  name: string | null;
  role: string | null;
};

const KEY = "user";
export const AUTH_EVENT = "auth:changed";

export function getStoredUser(): StoredUser | null {
  if (typeof window === "undefined") return null;
  const stored = window.localStorage.getItem(KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as StoredUser;
  } catch {
    return null;
  }
}

export function setStoredUser(user: StoredUser) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function clearStoredUser() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

