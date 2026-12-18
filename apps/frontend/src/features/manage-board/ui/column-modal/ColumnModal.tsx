
import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  createColumnThunk,
  updateColumnThunk,
} from '@/entities/column/model/columnSlice';
import type { Column } from '@/entities/column/model/types';

import styles from './ColumnModal.module.scss';

type ColumnModalProps = {
  boardId: number;
  column?: Column;
  onClose: () => void;
};

export function ColumnModal({
  boardId,
  column,
  onClose,
}: ColumnModalProps) {
  const dispatch = useAppDispatch();

  const {
    isCreating,
    createError,
    isUpdating,
    updateError,
  } = useAppSelector((state) => state.column);

  const isEditing = Boolean(column);
  const isLoading = isCreating || isUpdating;
  const error = isEditing ? updateError : createError;

  const [columnName, setColumnName] = useState(
    column?.columnName ?? '',
  );

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const name = columnName.trim();

    if (!name) return;

    try {
      if (column) {
        await dispatch(
          updateColumnThunk({
            columnId: column.columnId,
            data: { columnName: name },
          }),
        ).unwrap();
      } else {
        await dispatch(
          createColumnThunk({
            columnName: name,
            boardId,
          }),
        ).unwrap();
      }

      onClose();
    } catch {
      // Ошибка отображается через Redux
    }
  };

  return (
    <div className={styles.overlay} onClick={isLoading ? undefined : onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="column-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <h2 id="column-modal-title">
            {isEditing ? 'Редактировать колонку' : 'Создать колонку'}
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
              disabled={isLoading || !columnName.trim()}
            >
              {isLoading
                ? isEditing
                  ? 'Сохранение...'
                  : 'Создание...'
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
