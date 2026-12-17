
import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { createBoardThunk } from '@/entities/board/model/boardSlice';

import styles from './CreateBoardModal.module.scss';

type CreateBoardModalProps = {
  onClose: () => void;
};

export function CreateBoardModal({ onClose }: CreateBoardModalProps) {
  const dispatch = useAppDispatch();

  const { isCreating, createError } = useAppSelector(
    (state) => state.board,
  );

  const [boardName, setBoardName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = boardName.trim();

    if (!name) {
      return;
    }

    try {
      await dispatch(
        createBoardThunk({
          boardName: name,
          description: description.trim() || undefined,
        }),
      ).unwrap();

      onClose();
    } catch {
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-board-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 id="create-board-title">Создать доску</h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            disabled={isCreating}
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

          {createError && (
            <p className={styles.error} role="alert">
              {createError}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
              disabled={isCreating}
            >
              Отмена
            </button>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isCreating || !boardName.trim()}
            >
              {isCreating ? 'Создание...' : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
