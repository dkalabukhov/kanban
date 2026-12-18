
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { ApiError } from '@/shared/api';
import {
    createBoard as createBoardRequest,
    deleteBoard as deleteBoardRequest,
    updateBoard as updateBoardRequest,
    getBoard,
    getBoards,
    type CreateBoardDto,
    type UpdateBoardDto,
} from '../api/boardApi';
import type { Board, BoardState } from './types';

const initialState: BoardState = {
    boards: [],
    isLoading: false,
    error: null,
    isCreating: false,
    createError: null,
    isDeleting: false,
    deleteError: null,
    isUpdating: false,
    updateError: null,
    selectedBoard: null,
    isBoardLoading: false,
    boardError: null,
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

export const deleteBoardThunk = createAsyncThunk<
    number,
    number,
    { rejectValue: ApiError }
>('board/deleteBoard', async (boardId, { rejectWithValue }) => {
    try {
        await deleteBoardRequest(boardId);
        return boardId;
    } catch (error) {
        return rejectWithValue(error as ApiError);
    }
});

export const updateBoardThunk = createAsyncThunk<
    Board,
    { boardId: number; data: UpdateBoardDto },
    { rejectValue: ApiError }
>('board/updateBoard', async ({ boardId, data }, { rejectWithValue }) => {
    try {
        return await updateBoardRequest(boardId, data);
    } catch (error) {
        return rejectWithValue(error as ApiError);
    }
});

export const fetchBoard = createAsyncThunk<
    Board,
    number,
    { rejectValue: ApiError }
>('board/fetchBoard', async (boardId, { rejectWithValue }) => {
    try {
        return await getBoard(boardId);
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
            })
            .addCase(deleteBoardThunk.pending, (state) => {
                state.isDeleting = true;
                state.deleteError = null;
            })
            .addCase(deleteBoardThunk.fulfilled, (state, action) => {
                state.isDeleting = false;

                state.boards = state.boards.filter(
                    (board) => board.boardId !== action.payload,
                );
            })
            .addCase(deleteBoardThunk.rejected, (state, action) => {
                state.isDeleting = false;
                state.deleteError =
                    action.payload?.message ??
                    action.error.message ??
                    'Не удалось удалить доску';
            })
            .addCase(updateBoardThunk.pending, (state) => {
                state.isUpdating = true;
                state.updateError = null;
            })
            .addCase(updateBoardThunk.fulfilled, (state, action) => {
                state.isUpdating = false;

                const index = state.boards.findIndex(
                    (board) => board.boardId === action.payload.boardId,
                );

                if (index !== -1) {
                    state.boards[index] = action.payload;
                }
            })
            .addCase(updateBoardThunk.rejected, (state, action) => {
                state.isUpdating = false;
                state.updateError =
                    action.payload?.message ??
                    action.error.message ??
                    'Не удалось обновить доску';
            })
            .addCase(fetchBoard.pending, (state) => {
                state.isBoardLoading = true;
                state.boardError = null;
                state.selectedBoard = null;
            })
            .addCase(fetchBoard.fulfilled, (state, action) => {
                state.isBoardLoading = false;
                state.selectedBoard = action.payload;
            })
            .addCase(fetchBoard.rejected, (state, action) => {
                state.isBoardLoading = false;
                state.boardError =
                    action.payload?.message ??
                    action.error.message ??
                    'Не удалось загрузить доску';
            })
    },
});

export default boardSlice.reducer;
