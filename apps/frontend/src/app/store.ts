import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/model/authSlice';
import boardReducer from '@/entities/board/model/boardSlice'
import columnReducer from '@/entities/column/model/columnSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    board: boardReducer,
    column: columnReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;