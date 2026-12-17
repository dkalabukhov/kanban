
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { ApiError } from '@/shared/api';
import { createColumn, getColumns, updateColumn, type CreateColumnDto, type UpdateColumnDto } from '../api/columnApi';
import type { ColumnState, Column } from './types';
import { getErrorMessage } from '@/shared/helpers/getErrorMessage';

const initialState: ColumnState = {
    columns: [],
    isLoading: false,
    error: null,
    isCreating: false,
    createError: null,
    isUpdating: false,
    updateError: null,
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

export const createColumnThunk = createAsyncThunk<
    Column,
    CreateColumnDto,
    { rejectValue: ApiError }
>('column/createColumn', async (data, { rejectWithValue }) => {
    try {
        return await createColumn(data);
    } catch (error) {
        return rejectWithValue(error as ApiError);
    }
});

export const updateColumnThunk = createAsyncThunk<
    Column,
    { columnId: number; data: UpdateColumnDto },
    { rejectValue: string }
>('column/updateColumn', async ({ columnId, data }, thunkAPI) => {
    try {
        return await updateColumn(columnId, data);
    } catch (error) {
        return thunkAPI.rejectWithValue(getErrorMessage(error));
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
            })
            .addCase(createColumnThunk.pending, (state) => {
                state.isCreating = true;
                state.createError = null;
            })
            .addCase(createColumnThunk.fulfilled, (state, action) => {
                state.isCreating = false;
                state.columns.push(action.payload);
            })
            .addCase(createColumnThunk.rejected, (state, action) => {
                state.isCreating = false;
                state.createError =
                    action.payload?.message ??
                    action.error.message ??
                    'Не удалось создать колонку';
            })
            .addCase(updateColumnThunk.pending, (state) => {
                state.isUpdating = true;
                state.updateError = null;
            })
            .addCase(updateColumnThunk.fulfilled, (state, action) => {
                state.isUpdating = false;

                state.columns = state.columns.map((column) =>
                    column.columnId === action.payload.columnId
                        ? action.payload
                        : column,
                );
            })
            .addCase(updateColumnThunk.rejected, (state, action) => {
                state.isUpdating = false;
                state.updateError = action.payload ?? 'Не удалось обновить колонку';
            });
    },
});

export default columnSlice.reducer;
