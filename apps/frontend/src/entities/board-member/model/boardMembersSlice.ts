import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getBoardMembers } from '../api/boardMembersApi';
import type { BoardMember } from '../model/types';

type BoardMembersState = {
  members: BoardMember[];
  isLoading: boolean;
  error: string | null;
};

const initialState: BoardMembersState = {
  members: [],
  isLoading: false,
  error: null,
};

export const fetchBoardMembers = createAsyncThunk<
  BoardMember[],
  number,
  { rejectValue: string }
>(
  'boardMembers/fetchBoardMembers',
  async (boardId, thunkAPI) => {
    try {
      return await getBoardMembers(boardId);
    } catch (error) {
      const message =
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof error.message === 'string'
          ? error.message
          : 'Не удалось загрузить участников доски';

      return thunkAPI.rejectWithValue(message);
    }
  },
);

const boardMembersSlice = createSlice({
  name: 'boardMembers',
  initialState,
  reducers: {
    clearBoardMembers: (state) => {
      state.members = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoardMembers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.members = [];
      })
      .addCase(fetchBoardMembers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.members = action.payload;
      })
      .addCase(fetchBoardMembers.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload ?? 'Не удалось загрузить участников доски';
      });
  },
});

export const { clearBoardMembers } = boardMembersSlice.actions;

export default boardMembersSlice.reducer;