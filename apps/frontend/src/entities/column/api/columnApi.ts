import { api } from '@/shared/api';
import type { Column } from '../model/types';

export const getColumns = (boardId: number) => {
  return api.get<Column[]>(`/columns?boardId=${boardId}`);
};