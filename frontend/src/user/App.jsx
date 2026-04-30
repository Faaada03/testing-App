import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import AuthPage from "./pages/AuthPage";
import ForgotPassword from "./pages/ForgotPassword";
import VerifOTP from "./pages/VerifOTP";
import UbahPassword from "./pages/UbahPassword";
import UserDashboard from "./pages/Userdashboard"; // ← tambah import

function UserApp() {
    const navigate = useNavigate();
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        navigate("/user/login");
    };

    return (
        <Routes>
            <Route path="/login" element={<AuthPage />} />
            <Route path="/register" element={<AuthPage />} />
            <Route path="/forgot" element={<ForgotPassword />} />
            <Route path="/forgot/verifotp" element={<VerifOTP navigate={navigate} />} />
            <Route path="/forgot/verifotp/ubahpass" element={<UbahPassword navigate={navigate} />} />
            <Route path="/dashboard" element={ 
                user 
                    ? <UserDashboard user={user} onLogout={handleLogout} />
                    : <AuthPage />
            } />
        </Routes>
    );
}

export default UserApp;