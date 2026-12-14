
import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
  ApiError,
  AuthState,
  FieldErrors,
  LoginDto,
  RegisterDto,
  User,
} from './types';

async function parseApiError(response: Response): Promise<ApiError> {
  let data: Record<string, unknown> = {};

  try {
    data = await response.json();
  } catch {
  }

  const rawMessage = data.message;

  const message = Array.isArray(rawMessage)
    ? rawMessage.join(', ')
    : typeof rawMessage === 'string'
      ? rawMessage
      : 'Произошла ошибка';

  const validFields = ['email', 'password', 'name'];

  const field =
    typeof data.field === 'string' && validFields.includes(data.field)
      ? (data.field as keyof FieldErrors)
      : undefined;

  return {
    statusCode: response.status,
    code: typeof data.code === 'string' ? data.code : 'UNKNOWN_ERROR',
    message,
    field,
  };
}

export const registerUser = createAsyncThunk<
  User,
  RegisterDto,
  { rejectValue: ApiError }
>('auth/register', async (credentials, { rejectWithValue }) => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(credentials),
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  if (!response.ok) {
    return rejectWithValue(await parseApiError(response));
  }

  return (await response.json()) as User;
});

export const loginUser = createAsyncThunk<
  User,
  LoginDto,
  { rejectValue: ApiError }
>('auth/login', async (credentials, { rejectWithValue }) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  if (!response.ok) {
    return rejectWithValue(await parseApiError(response));
  }

  return (await response.json()) as User;
});

export const fetchCurrentUser = createAsyncThunk<
  User,
  void,
  { rejectValue: ApiError }
>('auth/fetchCurrentUser', async (_, { rejectWithValue }) => {
  const response = await fetch('/api/auth/me', {
    credentials: 'include',
  });

  if (!response.ok) {
    return rejectWithValue(await parseApiError(response));
  }

  return (await response.json()) as User;
});

export const logoutUser = createAsyncThunk<
  void,
  void,
  { rejectValue: ApiError }
>('auth/logoutUser', async (_, { rejectWithValue }) => {
  const response = await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });

  if (!response.ok) {
    return rejectWithValue(await parseApiError(response));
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

        if (action.payload?.field) {
          state.fieldErrors[action.payload.field] = action.payload.message;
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

        if (action.payload?.field) {
          state.fieldErrors[action.payload.field] = action.payload.message;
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
