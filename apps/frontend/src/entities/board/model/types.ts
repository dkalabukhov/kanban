export type Board = {
    boardId: number;
    ownerId: number;
    boardName: string;
    description: string | null;
    createdAt: string;
    updatedAt: string;
};

export type BoardState = {
    boards: Board[];
    isLoading: boolean;
    error: string | null;
    isCreating: boolean;
    createError: string | null;
    isDeleting: boolean;
    deleteError: string | null;
    isUpdating: boolean;
    updateError: string | null;
    selectedBoard: Board | null;
    isBoardLoading: boolean;
    boardError: string | null;
};