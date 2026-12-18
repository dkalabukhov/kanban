
import * as AlertDialog from '@radix-ui/react-alert-dialog';

import styles from './ConfirmModal.module.scss';

type ConfirmModalProps = {
    open: boolean;
    title: string;
    description: string;
    confirmText?: string;
    cancelText?: string;
    isLoading?: boolean;
    error?: string | null;
    onConfirm: () => void;
    onCancel: () => void;
};

export function ConfirmModal({
    open,
    title,
    description,
    confirmText = 'Подтвердить',
    cancelText = 'Отмена',
    isLoading = false,
    error = null,
    onConfirm,
    onCancel,
}: ConfirmModalProps) {
    return (
        <AlertDialog.Root
            open={open}
            onOpenChange={(nextOpen) => {
                if (!nextOpen) {
                    onCancel();
                }
            }}
        >
            <AlertDialog.Portal>
                <AlertDialog.Overlay className={styles.overlay} />

                <AlertDialog.Content className={styles.modal}>
                    <AlertDialog.Title className={styles.title}>
                        {title}
                    </AlertDialog.Title>

                    <AlertDialog.Description className={styles.description}>
                        {description}
                    </AlertDialog.Description>

                    {error && (
                        <p className={styles.error} role="alert">
                            {error}
                        </p>
                    )}

                    <div className={styles.actions}>
                        <AlertDialog.Cancel asChild>
                            <button
                                type="button"
                                className={styles.cancelButton}
                                disabled={isLoading}
                            >
                                {cancelText}
                            </button>
                        </AlertDialog.Cancel>

                        <button
                            type="button"
                            className={styles.confirmButton}
                            disabled={isLoading}
                            onClick={onConfirm}
                        >
                            {isLoading ? 'Подождите...' : confirmText}
                        </button>
                    </div>
                </AlertDialog.Content>
            </AlertDialog.Portal>
        </AlertDialog.Root >
    );
}
