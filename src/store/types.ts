export interface RegisterState {
  registerData: RegisterData;
  isLoading: boolean;
  error: string | null;
}

interface RegisterData {
  name: string;
  email: string;
  birthDate: string;
  cellphone: string;
  foodPreferences: string[];
  drinkPreferences: string[];
  freeTimePreferences: string[];
  musicPreferences: string[];
  weekDayPreferences: string[];
  password: string;
}
