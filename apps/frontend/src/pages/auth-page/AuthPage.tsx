import { useState } from 'react';
import styles from './AuthPage.module.scss';
import authImage from '@/assets/auth-side-image.webp';
import { RegisterForm } from '@/features/auth/ui/RegisterForm/RegisterForm';
import { LoginForm } from '@/features/auth/ui/LoginForm/LoginForm';
import { useAppSelector } from '@/app/hooks';
import { Navigate } from 'react-router';
import { LoadingSpinner } from '@/shared/ui/loading-spinner/LoadingSpinner';

export function AuthPage() {
    const [isRegistering, setIsRegistering] = useState(true)

    const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);

    const toggleAuthMode = () => {
        setIsRegistering((prev) => !prev);
    }

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <main className={styles.wrapper}>
            <div className={styles.leftSide}>
                <h1 className={styles.title}>
                    {isRegistering
                        ? 'Регистрация'
                        : 'Добро пожаловать'
                    }
                </h1>
                {isRegistering
                    ? <RegisterForm />
                    : <LoginForm />}
                <div className={styles.formChoice}>
                    {isRegistering
                        ? <p className={styles.formChoiceText}>Уже есть аккаунт?
                            <button type="button" onClick={toggleAuthMode} className={styles.formChoiceButton}>Войдите</button></p>
                        : <p className={styles.formChoiceText}>Нет аккаунта?
                            <button type="button" onClick={toggleAuthMode} className={styles.formChoiceButton}>Зарегистрируйтесь</button></p>
                    }

                </div>
            </div>
            <div className={styles.rightSide}>
                <img className={styles.authImage} src={authImage} alt="" />
            </div>
            {isAuthenticated && <Navigate to={'/dashboard'} replace />}
        </main>
    )
}