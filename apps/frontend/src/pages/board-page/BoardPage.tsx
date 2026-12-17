
import { useEffect } from 'react';
import { Link, useParams } from 'react-router';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchBoard } from '@/entities/board/model/boardSlice';
import { fetchColumns } from '@/entities/column/model/columnSlice';
import { LoadingSpinner } from '@/shared/ui/loading-spinner/LoadingSpinner';

import styles from './BoardPage.module.scss';

export function BoardPage() {
    const { boardId } = useParams<{ boardId: string }>();
    const dispatch = useAppDispatch();

    const {
        selectedBoard,
        isBoardLoading,
        boardError,
    } = useAppSelector((state) => state.board);

    const {
        columns,
        isLoading: isColumnsLoading,
        error: columnsError,
    } = useAppSelector((state) => state.column);

    useEffect(() => {
        if (!boardId) return;

        const id = Number(boardId);

        if (!Number.isInteger(id) || id <= 0) return;

        dispatch(fetchBoard(id));
        dispatch(fetchColumns(id));
    }, [boardId, dispatch]);

    if (isBoardLoading || isColumnsLoading) {
        return <LoadingSpinner />;
    }

    if (boardError || columnsError) {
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

                {columns.length === 0 ? (
                    <div className={styles.empty}>
                        <h2>Пока нет колонок</h2>
                        <p>Добавьте первую колонку, чтобы начать работу.</p>
                    </div>
                ) : (
                    <section className={styles.columns}>
                        {columns.map((column) => (
                            <article
                                key={column.columnId}
                                className={styles.column}
                            >
                                <h2 className={styles.columnTitle}>
                                    {column.columnName}
                                </h2>
                            </article>
                        ))}
                    </section>
                )}
            </div>
        </main>
    );
}
