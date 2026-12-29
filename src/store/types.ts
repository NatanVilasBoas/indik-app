import { User } from "@/services/types";

export interface RegisterState {
  registerData: RegisterData;
  isLoading: boolean;
  error: string | null;
}

export interface RegisterData {
  name: string;
  email: string;
  birthDate: string;
  cellphone: string;
  foodPreferences: string[];
  drinkPreferences: string[];
  freeTimePreferences: string[];
  musicPreferences: string[];
  weekDayPreferences: string[];
}

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
}

export interface PreferencesState {
  drinks: string[];
  freeTime: string[];
  music: string[];
  foods: string[];
}
