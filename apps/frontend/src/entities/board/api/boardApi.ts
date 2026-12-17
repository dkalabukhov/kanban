import { api } from '@/shared/api';
import type { Board } from '../model/types';

export const getBoards = () => {
  return api.get<Board[]>('/boards');
};