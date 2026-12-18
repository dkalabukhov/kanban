import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/model/authSlice';
import boardReducer from '@/entities/board/model/boardSlice'
import columnReducer from '@/entities/column/model/columnSlice'
import boardMembersReducer from '@/entities/board-member/model/boardMembersSlice';
import cardReducer from '@/entities/card/model/cardSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    board: boardReducer,
    column: columnReducer,
    boardMembers: boardMembersReducer,
    card: cardReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;