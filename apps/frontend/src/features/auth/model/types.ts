export type User = {
  userId: number;
  name: string;
  email: string;
};

export type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string[] | string | null;
};

export type LoginDto = {
  email: string;
  password: string;
}

export type RegisterDto = {
  name: string;
  email: string;
  password: string;
  photo?: string;
}