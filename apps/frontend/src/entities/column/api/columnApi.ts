import { api } from '@/shared/api';
import type { Column } from '../model/types';

export type CreateColumnDto = {
  columnName: string;
  boardId: number;
};

export const getColumns = (boardId: number) => {
  return api.get<Column[]>(`/columns?boardId=${boardId}`);
};

export const createColumn = (data: CreateColumnDto) => {
  return api.post<Column>('/columns', data);
};