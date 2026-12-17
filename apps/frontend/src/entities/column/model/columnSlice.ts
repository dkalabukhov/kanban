
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { ApiError } from '@/shared/api';
import { getColumns } from '../api/columnApi';
import type { ColumnState } from './types';

const initialState: ColumnState = {
  columns: [],
  isLoading: false,
  error: null,
};

export const fetchColumns = createAsyncThunk<
  Awaited<ReturnType<typeof getColumns>>,
  number,
  { rejectValue: ApiError }
>('column/fetchColumns', async (boardId, { rejectWithValue }) => {
  try {
    return await getColumns(boardId);
  } catch (error) {
    return rejectWithValue(error as ApiError);
  }
});

const columnSlice = createSlice({
  name: 'column',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchColumns.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.columns = [];
      })
      .addCase(fetchColumns.fulfilled, (state, action) => {
        state.isLoading = false;
        state.columns = action.payload;
      })
      .addCase(fetchColumns.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload?.message ??
          action.error.message ??
          'Не удалось загрузить колонки';
      });
  },
});

export default columnSlice.reducer;
