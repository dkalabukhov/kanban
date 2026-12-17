
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { ApiError } from '@/shared/api';
import {
  createBoard as createBoardRequest,
  getBoards,
  type CreateBoardDto,
} from '../api/boardApi';
import type { Board, BoardState } from './types';

const initialState: BoardState = {
  boards: [],
  isLoading: false,
  error: null,
  isCreating: false,
  createError: null,
};

export const fetchBoards = createAsyncThunk<
  Board[],
  void,
  { rejectValue: ApiError }
>('board/fetchBoards', async (_, { rejectWithValue }) => {
  try {
    return await getBoards();
  } catch (error) {
    return rejectWithValue(error as ApiError);
  }
});

export const createBoardThunk = createAsyncThunk<
  Board,
  CreateBoardDto,
  { rejectValue: ApiError }
>('board/createBoard', async (data, { rejectWithValue }) => {
  try {
    return await createBoardRequest(data);
  } catch (error) {
    return rejectWithValue(error as ApiError);
  }
});

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch boards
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
      })
      .addCase(createBoardThunk.pending, (state) => {
        state.isCreating = true;
        state.createError = null;
      })
      .addCase(createBoardThunk.fulfilled, (state, action) => {
        state.isCreating = false;
        state.boards.push(action.payload);
      })
      .addCase(createBoardThunk.rejected, (state, action) => {
        state.isCreating = false;
        state.createError =
          action.payload?.message ??
          action.error.message ??
          'Не удалось создать доску';
      });
  },
});

export default boardSlice.reducer;
