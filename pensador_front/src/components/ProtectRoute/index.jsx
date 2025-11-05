import { Navigate } from "react-router-dom";
import { getToken } from "../../utils/auth";

export function ProtectRoute({ childen }) {
    const token = getToken()
    if(!token){
        return <Navigate to='/login' replace />
    }
    return childen
}