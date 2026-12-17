import { api } from '@/shared/api';
import type { Board } from '../model/types';

export type CreateBoardDto = {
  boardName: string;
  description?: string;
};

export const getBoards = () => {
  return api.get<Board[]>('/boards');
};

export const createBoard = (data: CreateBoardDto) => {
  return api.post<Board>('/boards', data);
};

export const deleteBoard = (boardId: number) => {
  return api.delete<void>(`/boards/${boardId}`);
};