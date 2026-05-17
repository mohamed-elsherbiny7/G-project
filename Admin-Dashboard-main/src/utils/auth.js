import { useState, useEffect, useCallback } from "react";

export const TOKEN_KEY = "admin_token";
export const ADMIN_SESSION_KEY = "admin_session";

export const saveToken = (token) => {
  if (!token) return;
  window.localStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => window.localStorage.getItem(TOKEN_KEY);

export const deleteToken = () => window.localStorage.removeItem(TOKEN_KEY);

export const updateToken = (token) => {
  if (token) {
    saveToken(token);
  } else {
    deleteToken();
  }
};

export const saveAdminSession = (session) => {
  if (!session) return;
  window.localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
};

export const getAdminSession = () => {
  const session = window.localStorage.getItem(ADMIN_SESSION_KEY);
  return session ? JSON.parse(session) : null;
};

export const deleteAdminSession = () =>
  window.localStorage.removeItem(ADMIN_SESSION_KEY);

export const getAuthHeaders = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const authFetch = (input, init = {}) => {
  const baseHeaders =
    init.headers && typeof init.headers === "object" ? init.headers : {};

  const token = getToken();
  const headers = {
    ...baseHeaders,
    ...getAuthHeaders(),
  };

  try {
    const masked = token ? `${token.slice(0, 6)}...${token.slice(-4)}` : null;
    console.debug("authFetch ->", input, {
      hasToken: !!token,
      tokenSample: masked,
    });
  } catch (e) {
    /* ignore logging errors */
  }

  return fetch(input, {
    ...init,
    headers,
  }).then(async (res) => {
    if (res.status === 401) {
      try {
        const txt = await res.text();
        console.warn("authFetch 401 ->", input, {
          status: res.status,
          body: txt,
        });
      } catch (e) {
        console.warn("authFetch 401 ->", input, { status: res.status });
      }
    }
    return res;
  });
};

export const useAuth = () => {
  const [token, setTokenState] = useState(() => getToken());

  useEffect(() => {
    const handleStorage = () => setTokenState(getToken());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const login = useCallback((tokenValue) => {
    saveToken(tokenValue);
    setTokenState(tokenValue);
  }, []);

  const logout = useCallback(() => {
    deleteToken();
    deleteAdminSession();
    setTokenState(null);
  }, []);

  return {
    token,
    isAuth: Boolean(token),
    login,
    logout,
    getAuthHeaders,
    getAdminSession,
    saveAdminSession,
    deleteAdminSession,
  };
};
