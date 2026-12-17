
import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { createColumnThunk } from '@/entities/column/model/columnSlice';

import styles from './ColumnModal.module.scss';

type ColumnModalProps = {
  boardId: number;
  onClose: () => void;
};

export function ColumnModal({
  boardId,
  onClose,
}: ColumnModalProps) {
  const dispatch = useAppDispatch();

  const { isCreating, createError } = useAppSelector(
    (state) => state.column,
  );

  const [columnName, setColumnName] = useState('');

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const name = columnName.trim();

    if (!name) return;

    try {
      await dispatch(
        createColumnThunk({
          columnName: name,
          boardId,
        }),
      ).unwrap();

      onClose();
    } catch {
      // Ошибка отображается через Redux
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="column-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <h2 id="column-modal-title">Создать колонку</h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            disabled={isCreating}
            aria-label="Закрыть"
          >
            ×
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="column-name">Название</label>

            <input
              id="column-name"
              type="text"
              value={columnName}
              onChange={(event) => setColumnName(event.target.value)}
              placeholder="Например, В работе"
              maxLength={50}
              required
              autoFocus
              disabled={isCreating}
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
              disabled={isCreating || !columnName.trim()}
            >
              {isCreating ? 'Создание...' : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
