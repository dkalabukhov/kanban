import { api } from '@/shared/api';
import type { Column } from '../model/types';

export type CreateColumnDto = {
  columnName: string;
  boardId: number;
};

export type UpdateColumnDto = {
  columnName: string;
};

export const getColumns = (boardId: number) => {
  return api.get<Column[]>(`/columns?boardId=${boardId}`);
};

export const createColumn = (data: CreateColumnDto) => {
  return api.post<Column>('/columns', data);
};

export const updateColumn = (columnId: number, data: UpdateColumnDto) => {
  return api.patch<Column>(`/columns/${columnId}`, data);
};

export const deleteColumn = (columnId: number) => {
  return api.delete<void>(`/columns/${columnId}`);
};