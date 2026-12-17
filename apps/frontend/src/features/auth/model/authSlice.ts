
import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { api, type ApiError } from '@/shared/api';

import type {
  AuthState,
  FieldErrors,
  LoginDto,
  RegisterDto,
  User,
} from './types';

// Преобразование неизвестной ошибки в ApiError
function normalizeApiError(error: unknown): ApiError {
  if (
    typeof error === 'object' &&
    error !== null &&
    'statusCode' in error &&
    'message' in error &&
    typeof error.statusCode === 'number' &&
    typeof error.message === 'string'
  ) {
    return error as ApiError;
  }

  return {
    statusCode: 0,
    code: 'NETWORK_ERROR',
    message:
      error instanceof Error
        ? error.message
        : 'Не удалось выполнить запрос',
  };
}

// Проверка, относится ли ошибка к полю формы
function getFieldError(field?: string): keyof FieldErrors | undefined {
  const validFields: (keyof FieldErrors)[] = [
    'email',
    'password',
    'name',
  ];

  return validFields.find((item) => item === field);
}

export const registerUser = createAsyncThunk<
  User,
  RegisterDto,
  { rejectValue: ApiError }
>('auth/register', async (credentials, { rejectWithValue }) => {
  try {
    return await api.post<User>('/auth/register', credentials);
  } catch (error) {
    return rejectWithValue(normalizeApiError(error));
  }
});

export const loginUser = createAsyncThunk<
  User,
  LoginDto,
  { rejectValue: ApiError }
>('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    return await api.post<User>('/auth/login', credentials);
  } catch (error) {
    return rejectWithValue(normalizeApiError(error));
  }
});

export const fetchCurrentUser = createAsyncThunk<
  User,
  void,
  { rejectValue: ApiError }
>('auth/fetchCurrentUser', async (_, { rejectWithValue }) => {
  try {
    return await api.get<User>('/auth/me');
  } catch (error) {
    return rejectWithValue(normalizeApiError(error));
  }
});

export const logoutUser = createAsyncThunk<
  void,
  void,
  { rejectValue: ApiError }
>('auth/logoutUser', async (_, { rejectWithValue }) => {
  try {
    await api.post<void>('/auth/logout');
  } catch (error) {
    return rejectWithValue(normalizeApiError(error));
  }
});

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  fieldErrors: {},
  generalError: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {
    clearAuthErrors: (state) => {
      state.fieldErrors = {};
      state.generalError = null;
    },

    clearFieldError: (
      state,
      action: PayloadAction<keyof FieldErrors>,
    ) => {
      delete state.fieldErrors[action.payload];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.fieldErrors = {};
        state.generalError = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
        state.fieldErrors = {};
        state.generalError = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;

        const field = getFieldError(action.payload?.field);

        if (field) {
          state.fieldErrors[field] = action.payload!.message;
        } else {
          state.generalError =
            action.payload?.message ??
            action.error.message ??
            'Произошла ошибка';
        }
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.fieldErrors = {};
        state.generalError = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
        state.fieldErrors = {};
        state.generalError = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;

        const field = getFieldError(action.payload?.field);

        if (field) {
          state.fieldErrors[field] = action.payload!.message;
        } else {
          state.generalError =
            action.payload?.message ??
            action.error.message ??
            'Произошла ошибка';
        }
      })
      .addCase(fetchCurrentUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.isLoading = false;

        if (action.payload?.statusCode === 401) {
          state.user = null;
          state.isAuthenticated = false;
          return;
        }

        state.generalError =
          action.payload?.message ??
          action.error.message ??
          'Произошла ошибка';
      })
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
        state.generalError = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.isLoading = false;
        state.fieldErrors = {};
        state.generalError = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.generalError =
          action.payload?.message ??
          action.error.message ??
          'Произошла ошибка';
      });
  },
});

export const { clearAuthErrors, clearFieldError } = authSlice.actions;

export default authSlice.reducer;
