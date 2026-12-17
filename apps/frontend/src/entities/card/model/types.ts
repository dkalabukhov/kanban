export type Card = {
    cardId: number;
    title: string;
    description: string | null;
    deadline: string | null;
    columnId: number;
    position: number;
    createdAt: string;
    updatedAt: string;
    isDeleting: boolean;
    deleteError: string | null;
};

export type CreateCardDto = {
    title: string;
    columnId: number;
    description?: string;
    deadline?: string;
};

export type UpdateCardDto = {
    title?: string;
    description?: string | null;
    deadline?: string | null;
};