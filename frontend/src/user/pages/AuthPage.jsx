import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";
import "../styles/auth.css";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [animState, setAnimState] = useState(null);
  const t1 = useRef(null);
  const t2 = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  const ANIM_MS = 900;

  useEffect(() => {
    if (location.pathname.includes("register")) {
      setMode("register");
    } else {
      setMode("login");
    }
  }, [location.pathname]);

  const switchTo = (target) => {
    if (animState !== null) return;

    clearTimeout(t1.current);
    clearTimeout(t2.current);

    const animClass =
      target === "register"
        ? "animating-to-register"
        : "animating-to-login";

    setAnimState(animClass);

    t1.current = setTimeout(() => {
      setMode(target);
    }, ANIM_MS * 0.5);

    t2.current = setTimeout(() => {
      setAnimState(null);
    }, ANIM_MS + 50);
  };

  const isRegister = mode === "register";

  const cardClass = [
    "auth-card",
    isRegister ? "register-mode" : "login-mode",
    animState,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="app-root">
      
      <div className={cardClass}>

        {/* REGISTER */}
        <div className="panel-form-register">
          <RegisterForm
            switchMode={() => switchTo("login")}
            navigate={navigate}
          />
        </div>

        {/* LOGIN */}
        <div className="panel-form-login">
          <LoginForm
            switchMode={() => switchTo("register")}
            navigate={navigate}
          />
        </div>

        {/* PANEL BIRU */}
        <div className="panel-info">
          <div className="panel-info-inner">
            <div className="panel-text">
              <h1>
                {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}
              </h1>
              <p>
                {isRegister
                  ? "Silakan login untuk melanjutkan"
                  : "Daftar sekarang dan mulai perjalananmu"}
              </p>
            </div>

            <button
              className="switch-btn"
              onClick={() => switchTo(isRegister ? "login" : "register")}
            >
              {isRegister ? "Masuk" : "Daftar"}
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}