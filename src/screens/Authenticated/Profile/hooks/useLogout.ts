import { useLogoutMutation } from "@/services/endpoints/auth";
import { useRouter } from "expo-router";
import { useCallback } from "react";

/**
 * Encerra a sessão na API e volta para o login.
 * A sessão local é limpa mesmo se a chamada falhar (ver endpoint `logout`).
 */
export const useLogout = () => {
  const router = useRouter();
  const [logoutRequest, { isLoading }] = useLogoutMutation();

  const logout = useCallback(async () => {
    try {
      await logoutRequest().unwrap();
    } catch {
      // Ignorado: o endpoint já limpa a sessão local no `finally`.
    }
    router.replace("/");
  }, [logoutRequest, router]);

  return { logout, isLoading };
};
