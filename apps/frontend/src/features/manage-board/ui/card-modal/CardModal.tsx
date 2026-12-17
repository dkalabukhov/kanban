
import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  createCardThunk,
  updateCardThunk,
} from '@/entities/card/model/cardSlice';
import type { Card } from '@/entities/card/model/types';

import styles from './CardModal.module.scss';

type CardModalProps = {
  columnId: number;
  card?: Card;
  onClose: () => void;
};

const formatDate = (date: string | null | undefined): string => {
  if (!date) return '';

  return date.slice(0, 10);
};

export function CardModal({
  columnId,
  card,
  onClose,
}: CardModalProps) {
  const dispatch = useAppDispatch();

  const {
    isCreating,
    createError,
    isUpdating,
    updateError,
  } = useAppSelector((state) => state.card);

  const isEditing = Boolean(card);
  const isLoading = isCreating || isUpdating;
  const error = isEditing ? updateError : createError;

  const [title, setTitle] = useState(card?.title ?? '');
  const [description, setDescription] = useState(
    card?.description ?? '',
  );
  const [deadline, setDeadline] = useState(
    formatDate(card?.deadline),
  );

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) return;

    try {
      if (card) {
        await dispatch(
          updateCardThunk({
            cardId: card.cardId,
            data: {
              title: trimmedTitle,
              description: description.trim() || null,
              deadline: deadline
                ? new Date(`${deadline}T00:00:00`).toISOString()
                : null,
            },
          }),
        ).unwrap();
      } else {
        await dispatch(
          createCardThunk({
            title: trimmedTitle,
            columnId,
            ...(description.trim() && {
              description: description.trim(),
            }),
            ...(deadline && {
              deadline: new Date(
                `${deadline}T00:00:00`,
              ).toISOString(),
            }),
          }),
        ).unwrap();
      }

      onClose();
    } catch {
      // Ошибка отображается через Redux
    }
  };

  return (
    <div
      className={styles.overlay}
      onClick={isLoading ? undefined : onClose}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <h2 id="card-modal-title">
            {isEditing ? 'Редактировать карточку' : 'Создать карточку'}
          </h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            disabled={isLoading}
            aria-label="Закрыть"
          >
            ×
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="card-title">Название</label>

            <input
              id="card-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Название карточки"
              required
              autoFocus
              disabled={isLoading}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="card-description">Описание</label>

            <textarea
              id="card-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Описание карточки"
              rows={4}
              disabled={isLoading}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="card-deadline">Срок выполнения</label>

            <input
              id="card-deadline"
              type="date"
              value={deadline}
              onChange={(event) => setDeadline(event.target.value)}
              disabled={isLoading}
            />
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
              disabled={isLoading}
            >
              Отмена
            </button>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isLoading || !title.trim()}
            >
              {isLoading
                ? 'Сохранение...'
                : isEditing
                  ? 'Сохранить'
                  : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
