
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import styles from './LoginForm.module.scss';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  clearFieldError,
  loginUser,
} from '../../model/authSlice';

import type { FieldErrors } from '../../model/types';

import toast from 'react-hot-toast';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});

  const { fieldErrors } = useAppSelector((state) => state.auth);

  const dispatch = useAppDispatch();

  const isErrors = Object.keys(errors).length > 0;

  const validateEmail = (email: string): string | undefined => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return 'Email не соответствует допустимому формату';
    }
  };

  const validatePassword = (password: string): string | undefined => {
    if (password.trim().length === 0) {
        return 'Введите пароль'
    }
  };

  const validateForm = (): boolean => {
    const validationErrors: FieldErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(validationErrors).filter(
        ([, error]) => error !== undefined,
      ),
    ) as FieldErrors;

    setErrors(filteredErrors);

    return Object.keys(filteredErrors).length === 0;
  };

  const handleEmailInput = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    setEmail(value);

    const error = validateEmail(value);

    setErrors((prev) => {
      if (error) {
        return { ...prev, email: error };
      }

      const { email: _, ...rest } = prev;
      return rest;
    });

    dispatch(clearFieldError('email'));
  };

  const handlePasswordInput = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    setPassword(value);

    const error = validatePassword(value);

    setErrors((prev) => {
      if (error) {
        return { ...prev, password: error };
      }

      const { password: _, ...rest } = prev;
      return rest;
    });

    dispatch(clearFieldError('password'));
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await dispatch(
        loginUser({ email, password }),
      ).unwrap();

      toast.success('Добро пожаловать!');
    } catch (err) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'field' in err 
      ) {
        toast.error('message' in err ? String(err.message) : 'Произошла ошибка')
        return;
      } else {
            toast.error(
                err instanceof Error ? err.message : 'Произошла ошибка',
            );
        }
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className={styles.form}>
      <div className={styles.formElement}>
        <div className={styles.formGroup}>
          <label htmlFor="email">Email</label>

          <input
            type="email"
            id="email"
            value={email}
            onChange={handleEmailInput}
          />
        </div>

        {errors.email && (
          <p className={styles.error}>{errors.email}</p>
        )}

        {fieldErrors.email && (
          <p className={styles.error}>{fieldErrors.email}</p>
        )}
      </div>

      <div className={styles.formElement}>
        <div className={styles.formGroup}>
          <label htmlFor="password">Пароль</label>

          <input
            type="password"
            id="password"
            value={password}
            onChange={handlePasswordInput}
          />
        </div>

        {errors.password && (
          <p className={styles.error}>{errors.password}</p>
        )}

        {fieldErrors.password && (
          <p className={styles.error}>{fieldErrors.password}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isErrors}
        className={styles.formButton}
      >
        Войти
      </button>
    </form>
  );
}
