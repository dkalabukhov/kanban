import { logoutUser } from "@/features/auth/model/authSlice";
import { useAppDispatch, useAppSelector } from "../../app/hooks"

export function DashBoardPage() {
    const user = useAppSelector((state) => state.auth.user);

    const dispatch = useAppDispatch();



return (
    <div>DashBoard
        <ul>
            { user && Object.values(user).map((value, index) => <li key={index}>{value}</li>)}
        </ul>
        <button onClick={() => dispatch(logoutUser())}>Выйти</button>
    </div>
)}