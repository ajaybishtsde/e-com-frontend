export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role?: "ADMIN" | "USER";
}
export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
}
