
import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import type { Board } from '@/entities/board/model/types';
import {
  createBoardThunk,
  updateBoardThunk,
} from '@/entities/board/model/boardSlice';

import styles from './BoardModal.module.scss';

type BoardModalProps = {
  board?: Board | null;
  onClose: () => void;
};

export function BoardModal({ board = null, onClose }: BoardModalProps) {
  const dispatch = useAppDispatch();

  const {
    isCreating,
    createError,
    isUpdating,
    updateError,
  } = useAppSelector((state) => state.board);

  const isEditMode = Boolean(board);
  const isSubmitting = isCreating || isUpdating;

  const [boardName, setBoardName] = useState(board?.boardName ?? '');
  const [description, setDescription] = useState(
    board?.description ?? '',
  );

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const name = boardName.trim();

    if (!name) {
      return;
    }

    try {
      if (board) {
        await dispatch(
          updateBoardThunk({
            boardId: board.boardId,
            data: {
              boardName: name,
              description: description.trim(),
            },
          }),
        ).unwrap();
      } else {
        await dispatch(
          createBoardThunk({
            boardName: name,
            description: description.trim() || undefined,
          }),
        ).unwrap();
      }

      onClose();
    } catch {
      // Ошибка отображается через Redux
    }
  };

  const error = isEditMode ? updateError : createError;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="board-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 id="board-modal-title">
            {isEditMode ? 'Редактировать доску' : 'Создать доску'}
          </h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Закрыть"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="board-name">Название</label>

            <input
              id="board-name"
              type="text"
              value={boardName}
              onChange={(event) => setBoardName(event.target.value)}
              maxLength={100}
              required
              autoFocus
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="board-description">Описание</label>

            <textarea
              id="board-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={4}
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
              disabled={isSubmitting}
            >
              Отмена
            </button>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting || !boardName.trim()}
            >
              {isSubmitting
                ? 'Сохранение...'
                : isEditMode
                  ? 'Сохранить'
                  : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
