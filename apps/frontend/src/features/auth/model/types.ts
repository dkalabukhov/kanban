
export type User = {
  userId: number;
  name: string;
  email: string;
};

export type FieldErrors = {
  email?: string;
  password?: string;
  name?: string;
};

export type ApiError = {
  statusCode: number;
  code: string;
  message: string;
  field?: keyof FieldErrors;
};

export type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  fieldErrors: FieldErrors;
  generalError: string | null;
};

export type LoginDto = {
  email: string;
  password: string;
};

export type RegisterDto = {
  name: string;
  email: string;
  password: string;
  photo?: string;
};
