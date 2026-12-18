import { api } from '@/shared/api';
import type { BoardMember } from '../model/types';

export const getBoardMembers = (boardId: number) => {
  return api.get<BoardMember[]>(`/board-members?boardId=${boardId}`);
};