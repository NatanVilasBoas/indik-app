import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { AuthTokens, SignInRequest, User } from "../types";

// TODO: remover quando a API de login voltar a funcionar.

const MOCK_DELAY_MS = 5000;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let mockUser: User = {
  id: "mock-user-id",
  googleId: null,
  email: "mock@indika.app",
  firstName: "Usuário",
  lastName: "Teste",
  phone: "14999999999",
  birthday: "2000-01-01T00:00:00.000Z",
  isVerified: true,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

export const mockSignIn = async ({
  email,
  password,
}: SignInRequest): Promise<
  { data: AuthTokens } | { error: FetchBaseQueryError }
> => {
  await wait(MOCK_DELAY_MS);

  if (!email || !password) {
    return {
      error: {
        status: 400,
        data: { statusCode: 400, message: "Informe e-mail e senha." },
      },
    };
  }

  mockUser = { ...mockUser, email };

  return {
    data: {
      accessToken: "mock-access-token",
      refreshToken: "mock-refresh-token",
    },
  };
};

export const mockGetProfile = async (): Promise<{ data: User }> => {
  await wait(MOCK_DELAY_MS);
  return { data: mockUser };
};
