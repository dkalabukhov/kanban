import { useEffect, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { fetchBoards } from '@/entities/board/model/boardSlice';
import { LoadingSpinner } from '@/shared/ui/loading-spinner/LoadingSpinner';
import { BoardModal } from '@/features/manage-board/ui/board-modal/BoardModal';
import { deleteBoardThunk } from '@/entities/board/model/boardSlice';
import { Link, useNavigate } from 'react-router';
import type { Board } from '@/entities/board/model/types';
import toast from 'react-hot-toast';

import styles from './DashboardPage.module.scss';
import { logoutUser } from '@/features/auth/model/authSlice';
import { ConfirmModal } from '@/shared/ui/confirm-modal/ConfirmModal';
import { getErrorMessage } from '@/shared/helpers/getErrorMessage';

export function DashBoardPage() {
    const dispatch = useAppDispatch();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [boardToEdit, setBoardToEdit] = useState<Board | null>(null);
    const [boardToDelete, setBoardToDelete] = useState<number | null>(null);


    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await dispatch(logoutUser()).unwrap();
            navigate('/auth');
        } catch (error) {
            console.error('Не удалось выйти:', error);
        }
    };

    const handleCreate = () => {
        setBoardToEdit(null);
        setIsModalOpen(true);
    };

    const handleEdit = (board: Board) => {
        setBoardToEdit(board);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setBoardToEdit(null);
    }

    const { boards, isLoading, error, isDeleting, deleteError } = useAppSelector(
        (state) => state.board,
    );

    const { user } = useAppSelector((state) => state.auth)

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
                        type="button"
                        className={styles.logoutButton}
                        onClick={handleLogout}
                    >
                        Выйти
                    </button>
                </header>

                <div className={styles.controls}>
                    <button
                        className={styles.createButton}
                        onClick={handleCreate}
                    >
                        + Создать доску
                    </button>
                </div>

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

                                {board.ownerId === user?.userId && (
                                    <div className={styles.boardActions}>
                                        <button
                                            type="button"
                                            className={styles.editButton}
                                            onClick={() => handleEdit(board)}
                                        >
                                            Редактировать
                                        </button>

                                        <button
                                            type="button"
                                            className={styles.deleteButton}
                                            onClick={() => setBoardToDelete(board.boardId)}
                                            disabled={isDeleting}
                                        >
                                            Удалить
                                        </button>
                                    </div>
                                )}
                            </article>
                        ))}
                    </section>
                )}
            </div>
            {isModalOpen && (
                <BoardModal
                    board={boardToEdit}
                    onClose={handleCloseModal}
                />
            )}
            <ConfirmModal
                open={boardToDelete !== null}
                title="Удалить доску?"
                description="Это действие нельзя отменить. Доска будет удалена."
                confirmText="Удалить"
                cancelText="Отмена"
                isLoading={isDeleting}
                onConfirm={async () => {
                    if (boardToDelete === null) return;

                    try {
                        await dispatch(deleteBoardThunk(boardToDelete)).unwrap();
                        setBoardToDelete(null);
                    } catch (err) {
                        toast(getErrorMessage(err));
                    }
                }}
                onCancel={() => setBoardToDelete(null)}
            />
        </main>
    );
}