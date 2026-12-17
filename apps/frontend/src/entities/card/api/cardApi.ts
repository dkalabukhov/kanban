import { api } from '@/shared/api';
import type { Card, CreateCardDto, UpdateCardDto } from '../model/types';

export const getColumnCards = (columnId: number) => {
  return api.get<Card[]>(`/cards?columnId=${columnId}`);
};

export const createCard = (data: CreateCardDto) => {
  return api.post<Card>('/cards', data);
};

export const updateCard = (
  cardId: number,
  data: UpdateCardDto,
) => {
  return api.patch<Card>(`/cards/${cardId}`, data);
};

export const deleteCard = (cardId: number) => {
  return api.delete<void>(`/cards/${cardId}`);
};