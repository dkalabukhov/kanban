export type Column = {
    columnId: number;
    columnName: string;
    boardId: number;
    position: number;
    createdAt: string;
    updatedAt: string;
};

export type ColumnState = {
    columns: Column[];
    isLoading: boolean;
    error: string | null;
    isCreating: boolean;
    createError: string | null;
    isUpdating: boolean;
    updateError: string | null;
    isDeleting: boolean;
    deleteError: string | null;
};