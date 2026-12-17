import { useEffect, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchBoards } from '@/entities/board/model/boardSlice';
import { LoadingSpinner } from '@/shared/ui/LoadingSpinner';
import { CreateBoardModal } from '@/features/manage-board/ui/CreateBoardModal/CreateBoardModal';

import styles from './DashboardPage.module.scss';

export function DashBoardPage() {
    const dispatch = useAppDispatch();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { boards, isLoading, error } = useAppSelector(
        (state) => state.board,
    );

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
                            <article
                                key={board.boardId}
                                className={styles.boardCard}
                            >
                                <h2 className={styles.boardTitle}>
                                    {board.boardName}
                                </h2>

                                <p className={styles.boardDescription}>
                                    {board.description || 'Описание отсутствует'}
                                </p>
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