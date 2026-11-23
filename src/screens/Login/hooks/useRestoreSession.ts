import { useLazyGetProfileQuery } from "@/services/endpoints/user";
import { tokenStorage } from "@/services/tokenStorage";
import { useAppDispatch } from "@/store/hooks";
import { AuthActions } from "@/store/slices/auth";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

/**
 * Tenta restaurar a sessão a partir dos tokens salvos no SecureStore.
 * Se o perfil for carregado com sucesso, redireciona para a área autenticada.
 */
export const useRestoreSession = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [getProfile] = useLazyGetProfileQuery();
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const restore = async () => {
      try {
        const tokens = await tokenStorage.load();
        if (!tokens) return;

        dispatch(AuthActions.setCredentials(tokens));
        await getProfile().unwrap();

        if (isMounted) router.replace("/authenticated");
      } catch {
        dispatch(AuthActions.logout());
      } finally {
        if (isMounted) setIsRestoring(false);
      }
    };

    void restore();

    return () => {
      isMounted = false;
    };
  }, [dispatch, getProfile, router]);

  return { isRestoring };
};
