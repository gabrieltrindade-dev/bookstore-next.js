"use client";

import { useEffect, useState } from "react";
import { login as loginService, logout as logoutService, isAuthenticated } from "../Services/useService";

export function useAuth() {
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const [checked, setChecked] = useState<boolean>(false);

  useEffect(() => {
    try {
      const auth = isAuthenticated();
      setAuthenticated(!!auth);
      
      setChecked(true);
    } catch (e) {
      
      setAuthenticated(false);
      setChecked(true);
    }
  }, []);

  async function login(email: string, password: string) {
    await loginService(email, password);
    setAuthenticated(true);
  }

  function logout() {
    logoutService();
    setAuthenticated(false);
  }

  return { authenticated, checked, login, logout };
}

