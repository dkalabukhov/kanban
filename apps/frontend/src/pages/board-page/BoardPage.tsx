
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchBoard } from '@/entities/board/model/boardSlice';
import { deleteColumnThunk, fetchColumns } from '@/entities/column/model/columnSlice';
import { LoadingSpinner } from '@/shared/ui/loading-spinner/LoadingSpinner';

import styles from './BoardPage.module.scss';
import { ColumnModal } from '@/features/manage-board/ui/column-modal/ColumnModal';
import type { Column } from '@/entities/column/model/types';
import { fetchBoardMembers } from '@/entities/board-member/model/boardMembersSlice';
import { ConfirmModal } from '@/shared/ui/confirm-modal/ConfirmModal';

export function BoardPage() {
    const { boardId } = useParams<{ boardId: string }>();
    const dispatch = useAppDispatch();

    const { user } = useAppSelector((state) => state.auth);

    const {
        members,
        isLoading: isMembersLoading,
        error: membersError,
    } = useAppSelector((state) => state.boardMembers);

    const [deletingColumn, setDeletingColumn] = useState<Column | null>(null);

    const [columnModal, setColumnModal] = useState<Column | null | false>(false);

    const {
        selectedBoard,
        isBoardLoading,
        boardError,
    } = useAppSelector((state) => state.board);

    const {
        columns,
        isLoading: isColumnsLoading,
        error: columnsError,
        isDeleting,
        deleteError,
    } = useAppSelector((state) => state.column);

    useEffect(() => {
        if (!boardId) return;

        const id = Number(boardId);

        if (!Number.isInteger(id) || id <= 0) return;

        dispatch(fetchBoard(id));
        dispatch(fetchColumns(id));
        dispatch(fetchBoardMembers(id));
    }, [boardId, dispatch]);

    const currentMember = members.find(
        (member) => member.member.userId === user?.userId,
    );

    const handleDeleteColumn = async () => {
        if (!deletingColumn) return;

        try {
            await dispatch(
                deleteColumnThunk(deletingColumn.columnId),
            ).unwrap();

            setDeletingColumn(null);
        } catch {
            // Ошибка отображается через ConfirmModal
        }
    };

    const canManageColumns =
        currentMember?.boardRole.roleName === 'owner' ||
        currentMember?.boardRole.roleName === 'admin';

    if (isBoardLoading || isColumnsLoading || isMembersLoading) {
        return <LoadingSpinner />;
    }

    if (boardError || columnsError || membersError) {
        return (
            <main className={styles.page}>
                <div className={styles.container}>
                    <p className={styles.error}>
                        {boardError || columnsError}
                    </p>
                </div>
            </main>
        );
    }

    if (!selectedBoard) {
        return null;
    }

    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <Link to="/dashboard" className={styles.backButton}>
                        ← Назад к доскам
                    </Link>
                    <div>
                        <h1 className={styles.title}>
                            {selectedBoard.boardName}
                        </h1>

                        {selectedBoard.description && (
                            <p className={styles.description}>
                                {selectedBoard.description}
                            </p>
                        )}
                    </div>
                </header>

                <div className={styles.controls}>
                    {canManageColumns &&
                        <button
                            type="button"
                            className={styles.addColumnButton}
                            onClick={() => setColumnModal(null)}
                        >
                            + Добавить колонку
                        </button>
                    }
                </div>

                {columns.length === 0 ? (
                    <div className={styles.empty}>
                        <h2>Пока нет колонок</h2>
                        <p>Добавьте первую колонку, чтобы начать работу.</p>
                    </div>
                ) : (
                    <section className={styles.columns}>
                        {columns.map((column) => (
                            <article key={column.columnId} className={styles.column}>
                                <div className={styles.columnHeader}>
                                    <h2 className={styles.columnTitle}>{column.columnName}</h2>

                                    {canManageColumns &&
                                        <button
                                            className={styles.editColumnButton}
                                            type="button"
                                            onClick={() => setColumnModal(column)}
                                        >
                                            Редактировать
                                        </button>}

                                    {canManageColumns && (
                                        <button
                                            type="button"
                                            className={styles.deleteColumnButton}
                                            onClick={() => setDeletingColumn(column)}
                                        >
                                            Удалить
                                        </button>
                                    )}
                                </div>
                            </article>
                        ))}
                    </section>
                )}
            </div>
            {columnModal !== false && (
                <ColumnModal
                    boardId={selectedBoard.boardId}
                    column={columnModal ?? undefined}
                    onClose={() => setColumnModal(false)}
                />
            )}
            {deletingColumn && (
                <ConfirmModal
                    open={true}
                    title="Удалить колонку?"
                    description={`Вы действительно хотите удалить колонку «${deletingColumn.columnName}»?`}
                    confirmText="Удалить"
                    cancelText="Отмена"
                    isLoading={isDeleting}
                    error={deleteError}
                    onConfirm={handleDeleteColumn}
                    onCancel={() => setDeletingColumn(null)}
                />
            )}
        </main>
    );
}
