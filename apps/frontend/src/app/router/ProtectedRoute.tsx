import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../hooks";
import { LoadingSpinner } from "@/shared/ui/loading-spinner/LoadingSpinner";

export function ProtectedRoute() {
    const { isLoading, isAuthenticated } = useAppSelector((state) => state.auth)

    if (!isLoading && !isAuthenticated) {
        return <Navigate to='/auth' replace />
    }
return (
    <>
        { isLoading
            ? <LoadingSpinner />
            : <Outlet />
        }
    </>
)}