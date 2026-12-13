import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AuthState, LoginDto, RegisterDto, User } from "./types";

export const loginUser = createAsyncThunk<User, LoginDto>(
    'auth/login',
    async (credentials) => {
        const response = await fetch(`/api/auth/login`, {
            method: 'POST',
            body: JSON.stringify(credentials),
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}. Message: ${data.message}`);
        }


        return data;
    });

export const registerUser = createAsyncThunk<User, RegisterDto>(
    'auth/register',
    async (credentials) => {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify(credentials),
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });

        const data = await response.json()

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}. Message: ${data.message}`)
        }

        return data;
    });

export const fetchCurrentUser = createAsyncThunk<
    User,
    void,
    { rejectValue: number }
>(
    'auth/fetchCurrentUser',
    async (_, { rejectWithValue }) => {
        const response = await fetch('/api/auth/me', {
            credentials: 'include'
        });

        const data = await response.json();

        if (!response.ok) {
            return rejectWithValue(response.status)
        }

        return data;
    });

export const logoutUser = createAsyncThunk<void>(
    'auth/logoutUser',
    async () => {
        const response = await fetch('/api/auth/logout', {
            method: 'POST',
            credentials: 'include',
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}. Message: ${data.message}`)
        }
    }
)


const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
};


const authSlice = createSlice({
    name: 'auth',
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                const { email, name, userId } = action.payload;
                state.user = { email, name, userId };
                state.isAuthenticated = true;
                state.isLoading = false;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message ?? 'Произошла ошибка';
            })
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                const { email, name, userId } = action.payload;
                state.isLoading = false;
                state.isAuthenticated = true;
                state.error = null;
                state.user = { email, name, userId }
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message ?? 'Произошла ошибка';
            })
            .addCase(fetchCurrentUser.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchCurrentUser.fulfilled, (state, action) => {
                const { email, name, userId } = action.payload;
                state.isLoading = false;
                state.isAuthenticated = true;
                state.user = { email, name, userId };
                state.error = null;

            })
            .addCase(fetchCurrentUser.rejected, (state, action) => {
                state.isLoading = false;
                if (action.payload === 401) {
                    state.user = null;
                    state.isAuthenticated = false;
                }
            })
            .addCase(logoutUser.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.isLoading = false;
                state.isAuthenticated = false;
                state.user = null;
                state.error = null;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message ?? 'Произошла ошибка';
            })
    }
});

export default authSlice.reducer;