const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_URL não definida. Configure-a no arquivo .env na raiz do projeto.",
  );
}

export const env = {
  apiUrl,
  /**
   * Mocka login e perfil enquanto a API de auth está fora do ar.
   * Só vale em desenvolvimento: build de produção sempre usa a API real.
   */
  mockAuth: __DEV__ && process.env.EXPO_PUBLIC_MOCK_AUTH === "true",
};
