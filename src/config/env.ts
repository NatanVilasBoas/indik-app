const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_URL não definida. Configure-a no arquivo .env na raiz do projeto.",
  );
}

export const env = {
  apiUrl,
};
