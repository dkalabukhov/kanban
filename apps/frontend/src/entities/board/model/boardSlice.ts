import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { ApiError } from '@/shared/api';
import { getBoards } from '../api/boardApi';
import type { BoardState } from './types';

const initialState: BoardState = {
  boards: [],
  isLoading: false,
  error: null,
};

export const fetchBoards = createAsyncThunk<
  Awaited<ReturnType<typeof getBoards>>,
  void,
  { rejectValue: ApiError }
>('board/fetchBoards', async (_, { rejectWithValue }) => {
  try {
    return await getBoards();
  } catch (error) {
    return rejectWithValue(
      error as ApiError,
    );
  }
});

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoards.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBoards.fulfilled, (state, action) => {
        state.isLoading = false;
        state.boards = action.payload;
      })
      .addCase(fetchBoards.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload?.message ??
          action.error.message ??
          'Не удалось загрузить доски';
      });
  },
});

export default boardSlice.reducer;