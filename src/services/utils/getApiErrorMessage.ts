import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { SerializedError } from "@reduxjs/toolkit";
import { ApiErrorResponse } from "../types";

const DEFAULT_MESSAGE = "Algo deu errado. Tente novamente.";

const isFetchBaseQueryError = (error: unknown): error is FetchBaseQueryError =>
  typeof error === "object" && error !== null && "status" in error;

const isApiErrorResponse = (data: unknown): data is ApiErrorResponse =>
  typeof data === "object" && data !== null && "message" in data;

/**
 * Extrai uma mensagem legível de um erro retornado pelo RTK Query.
 */
export const getApiErrorMessage = (
  error: FetchBaseQueryError | SerializedError | unknown,
  fallback = DEFAULT_MESSAGE,
): string => {
  if (isFetchBaseQueryError(error)) {
    if (error.status === "FETCH_ERROR" || error.status === "TIMEOUT_ERROR") {
      return "Não foi possível conectar ao servidor. Verifique sua conexão.";
    }

    if (isApiErrorResponse(error.data)) {
      const { message } = error.data;
      return Array.isArray(message) ? message[0] : message;
    }
  }

  return fallback;
};
