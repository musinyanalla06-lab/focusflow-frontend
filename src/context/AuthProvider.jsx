import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { loginApi, registerApi, profileApi } from "../api/auth";

const TOKEN_KEY = "focusflow_token";
const ACCOUNTS_KEY = "knownAccounts";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_KEY)
  );
  const [accounts, setAccounts] = useState(
    () => JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || []
  );
  const [loading, setLoading] = useState(true);

  /* ===== LOAD USER ===== */
  useEffect(() => {
    async function loadUser() {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const me = await profileApi(token);
        setUser(me);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [token]);

  /* ===== LOGIN ===== */
  async function login({ login, password }) {
    const data = await loginApi(login, password);

    // token
    localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);

    // accounts
    setAccounts(prev => {
      if (prev.find(a => a.id === data.user.id)) {
        return prev;
      }

      const updated = [
        ...prev,
        {
          id: data.user.id,
          name: data.user.name,
          email: data.user.email,
          token: data.token,
        },
      ];

      localStorage.setItem(
        ACCOUNTS_KEY,
        JSON.stringify(updated)
      );

      return updated;
    });

    setUser(data.user);
  }

  async function register(data) {
    await registerApi(data);
  }

  /* ===== LOGOUT ===== */
  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }

  /* ===== REMOVE ACCOUNT ===== */
  function removeAccount(accountId) {
    const ok = window.confirm(
      "Вы точно хотите удалить этот аккаунт?"
    );
    if (!ok) return;

    setAccounts(prev => {
      const updated = prev.filter(a => a.id !== accountId);
      localStorage.setItem(
        ACCOUNTS_KEY,
        JSON.stringify(updated)
      );
      return updated;
    });

    if (user?.id === accountId) {
      logout();
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        accounts,
        login,
        register,
        logout,
        removeAccount,
        isAuth: !!user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
