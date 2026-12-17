import { useEffect, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchBoards } from '@/entities/board/model/boardSlice';
import { LoadingSpinner } from '@/shared/ui/LoadingSpinner';
import { CreateBoardModal } from '@/features/manage-board/ui/CreateBoardModal/CreateBoardModal';
import { deleteBoardThunk } from '@/entities/board/model/boardSlice';
import { Link } from 'react-router';

import styles from './DashboardPage.module.scss';

export function DashBoardPage() {
    const dispatch = useAppDispatch();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleDelete = (boardId: number) => {
        const confirmed = window.confirm(
            'Вы действительно хотите удалить эту доску?',
        );

        if (confirmed) {
            dispatch(deleteBoardThunk(boardId));
        }
    };

    const { boards, isLoading, error, isDeleting, deleteError } = useAppSelector(
        (state) => state.board,
    );

    const { user } = useAppSelector((state) => state.auth )

    useEffect(() => {
        dispatch(fetchBoards());
    }, [dispatch]);

    if (isLoading) {
        return (
            <main className={styles.page}>
                <LoadingSpinner />
            </main>
        );
    }

    if (error) {
        return (
            <main className={styles.page}>
                <p className={styles.error}>{error}</p>
            </main>
        );
    }

    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Мои доски</h1>
                        <p className={styles.subtitle}>
                            Все ваши проекты в одном месте
                        </p>
                        {deleteError && (
                            <p className={styles.error} role="alert">
                                {deleteError}
                            </p>
                        )}
                    </div>

                    <button
                        className={styles.createButton}
                        onClick={() => setIsModalOpen(true)}
                    >
                        + Создать доску
                    </button>
                </header>

                {boards.length === 0 ? (
                    <div className={styles.empty}>
                        <h2>Пока нет досок</h2>
                        <p>Создайте первую доску, чтобы начать работу.</p>
                    </div>
                ) : (
                    <section className={styles.boardGrid}>
                        {boards.map((board) => (
                            <article key={board.boardId} className={styles.boardCard}>
                                <Link
                                    to={`/boards/${board.boardId}`}
                                    className={styles.boardLink}
                                >
                                    <h2 className={styles.boardTitle}>
                                        {board.boardName}
                                    </h2>

                                    <p className={styles.boardDescription}>
                                        {board.description || 'Описание отсутствует'}
                                    </p>
                                </Link>

                                { board.ownerId === user?.userId &&
                                <button
                                    type="button"
                                    className={styles.deleteButton}
                                    onClick={() => handleDelete(board.boardId)}
                                    disabled={isDeleting}
                                >
                                    Удалить
                                </button>
                                }
                            </article>
                        ))}
                    </section>
                )}
            </div>
            {isModalOpen && (
                <CreateBoardModal onClose={() => setIsModalOpen(false)} />
            )}
        </main>
    );
}