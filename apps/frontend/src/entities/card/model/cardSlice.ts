import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import {
    createCard as createCardRequest,
    deleteCard,
    getColumnCards,
    updateCard,
} from '../api/cardApi';

import type { Card, CreateCardDto, UpdateCardDto } from './types';

type CardState = {
    cards: Card[];
    isLoading: boolean;
    error: string | null;
    isCreating: boolean;
    createError: string | null;
    pendingFetches: number;
    isUpdating: boolean;
    updateError: string | null;
    isDeleting: boolean;
    deleteError: string | null;
};

const initialState: CardState = {
    cards: [],
    isLoading: false,
    error: null,
    isCreating: false,
    createError: null,
    pendingFetches: 0,
    isUpdating: false,
    updateError: null,
    isDeleting: false,
    deleteError: null,
};

const getErrorMessage = (error: unknown): string => {
    if (
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof error.message === 'string'
    ) {
        return error.message;
    }

    return 'Произошла неизвестная ошибка';
};

export const fetchCards = createAsyncThunk<
    Card[],
    number,
    { rejectValue: string }
>(
    'card/fetchCards',
    async (columnId, thunkAPI) => {
        try {
            return await getColumnCards(columnId);
        } catch (error) {
            return thunkAPI.rejectWithValue(getErrorMessage(error));
        }
    },
);

export const createCardThunk = createAsyncThunk<
    Card,
    CreateCardDto,
    { rejectValue: string }
>(
    'card/createCard',
    async (data, thunkAPI) => {
        try {
            return await createCardRequest(data);
        } catch (error) {
            return thunkAPI.rejectWithValue(getErrorMessage(error));
        }
    },
);

export const updateCardThunk = createAsyncThunk<
    Card,
    { cardId: number; data: UpdateCardDto },
    { rejectValue: string }
>(
    'card/updateCard',
    async ({ cardId, data }, thunkAPI) => {
        try {
            return await updateCard(cardId, data);
        } catch (error) {
            return thunkAPI.rejectWithValue(getErrorMessage(error));
        }
    },
);

export const deleteCardThunk = createAsyncThunk<
    number,
    number,
    { rejectValue: string }
>(
    'card/deleteCard',
    async (cardId, thunkAPI) => {
        try {
            await deleteCard(cardId);
            return cardId;
        } catch (error) {
            return thunkAPI.rejectWithValue(getErrorMessage(error));
        }
    },
);

const cardSlice = createSlice({
    name: 'card',
    initialState,
    reducers: {
        clearCards: (state) => {
            state.cards = [];
            state.error = null;
            state.createError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCards.pending, (state) => {
                state.pendingFetches += 1;
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCards.fulfilled, (state, action) => {
                state.pendingFetches -= 1;
                state.isLoading = state.pendingFetches > 0;

                const columnId = action.meta.arg;

                state.cards = [
                    ...state.cards.filter((card) => card.columnId !== columnId),
                    ...action.payload,
                ];
            })
            .addCase(fetchCards.rejected, (state, action) => {
                state.pendingFetches -= 1;
                state.isLoading = state.pendingFetches > 0;
                state.error =
                    action.payload ?? 'Не удалось загрузить карточки';
            })
            .addCase(createCardThunk.pending, (state) => {
                state.isCreating = true;
                state.createError = null;
            })
            .addCase(createCardThunk.fulfilled, (state, action) => {
                state.isCreating = false;
                state.cards.push(action.payload);
            })
            .addCase(createCardThunk.rejected, (state, action) => {
                state.isCreating = false;
                state.createError =
                    action.payload ?? 'Не удалось создать карточку';
            })
            .addCase(updateCardThunk.pending, (state) => {
                state.isUpdating = true;
                state.updateError = null;
            })
            .addCase(updateCardThunk.fulfilled, (state, action) => {
                state.isUpdating = false;

                state.cards = state.cards.map((card) =>
                    card.cardId === action.payload.cardId
                        ? action.payload
                        : card,
                );
            })
            .addCase(updateCardThunk.rejected, (state, action) => {
                state.isUpdating = false;
                state.updateError =
                    action.payload ?? 'Не удалось обновить карточку';
            })
            .addCase(deleteCardThunk.pending, (state) => {
                state.isDeleting = true;
                state.deleteError = null;
            })
            .addCase(deleteCardThunk.fulfilled, (state, action) => {
                state.isDeleting = false;

                state.cards = state.cards.filter(
                    (card) => card.cardId !== action.payload,
                );
            })
            .addCase(deleteCardThunk.rejected, (state, action) => {
                state.isDeleting = false;
                state.deleteError =
                    action.payload ?? 'Не удалось удалить карточку';
            });
    },
});

export const { clearCards } = cardSlice.actions;

export default cardSlice.reducer;