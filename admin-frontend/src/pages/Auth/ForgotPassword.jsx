import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed");
      }

      setMessage("📩 Hệ thống đã gửi liên kết khôi phục mật khẩu!");

      // 👉 Chờ 1 giây cho người dùng thấy message rồi điều hướng
      setTimeout(() => {
        navigate(`/reset-password?email=${encodeURIComponent(email)}`);
      }, 800);

    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("❌ Email không tồn tại hoặc đã xảy ra lỗi. Vui lòng thử lại.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h2 className="login-title">Quên mật khẩu?</h2>
        <p className="login-subtitle">
          Nhập email của bạn để nhận liên kết đặt lại mật khẩu 🔐
        </p>

        {error && <p className="login-error">{error}</p>}
        {message && <p className="login-success">{message}</p>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <input
              type="email"
              className="login-input"
              placeholder="Nhập email của bạn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Gửi yêu cầu
          </button>
        </form>

        <div className="login-footer">
          <p>
            <a href="/login">⬅ Quay lại đăng nhập</a>
          </p>
        </div>
      </div>
    </div>
  );
}
