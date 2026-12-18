import { BrowserRouter, Route, Routes } from "react-router";
import { App } from "../../App";
import { AuthPage } from "../../pages/auth-page/AuthPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { DashBoardPage } from "@/pages/dashboard-page/ui/DashBoardPage";
import { BoardPage } from "@/pages/board-page/BoardPage";

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<App />} />
                <Route path='/auth' element={<AuthPage />} />
                <Route element={<ProtectedRoute />}>
                    <Route path='/dashboard' element={<DashBoardPage />} />
                    <Route path='/boards/:boardId' element={<BoardPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}