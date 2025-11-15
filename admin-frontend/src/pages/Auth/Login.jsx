import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./Login.css"; // 👉 thêm file CSS riêng

export default function Login() {
  const { signin } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const user = await signin(username, password);
      if (user) {
        console.log("✅ Login success, redirecting...");
        navigate("/");
      }
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Tên đăng nhập hoặc mật khẩu không đúng");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Đăng nhập hệ thống</h2>
        <p className="login-subtitle">Chào mừng bạn quay trở lại 🎵</p>

        {error && <p className="login-error">{error}</p>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <input
              type="text"
              className="login-input"
              placeholder="Tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              className="login-input"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Đăng nhập
          </button>
        </form>

        <div className="login-footer">
          <p>Chưa có tài khoản? <a href="/register">Đăng ký ngay</a></p>
          <p><a href="/forgot-password">Quên mật khẩu</a></p>
        </div>
      </div>
    </div>
  );
}
