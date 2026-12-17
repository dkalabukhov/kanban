export const getErrorMessage = (err: unknown): string => {
    if (typeof err === 'string') {
        return err;
    }

    if (err instanceof Error) {
        return err.message;
    }

    if (
        typeof err === 'object' &&
        err !== null &&
        'message' in err &&
        typeof err.message === 'string'
    ) {
        return err.message;
    }

    return 'Произошла неизвестная ошибка';
};