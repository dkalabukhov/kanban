import { useEffect } from 'react';
import { useAppDispatch } from '../hooks';
import { fetchCurrentUser } from '../../features/auth/model/authSlice';

type Props = {
    children: React.ReactNode;
};

export function AuthProvider({ children }: Props) {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(fetchCurrentUser());
    }, [dispatch]);

    return children;
}