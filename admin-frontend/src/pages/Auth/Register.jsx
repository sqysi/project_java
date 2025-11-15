import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // 👉 Dùng lại style của login luôn

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    fullname: "",
    email: "",
    phoneNumber: "",
    address: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Đăng ký thất bại");
      }

      setSuccess("🎉 Đăng ký thành công! Đang chuyển hướng...");
      setTimeout(() => navigate("/login"), 1500);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Tài khoản đã tồn tại hoặc dữ liệu không hợp lệ");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Đăng ký tài khoản</h2>
        <p className="login-subtitle">Tạo tài khoản mới để sử dụng hệ thống ✨</p>

        {error && <p className="login-error">{error}</p>}
        {success && <p className="login-success">{success}</p>}

        <form onSubmit={handleSubmit} className="login-form">

          <div className="form-group">
            <input
              type="text"
              name="username"
              className="login-input"
              placeholder="Tên đăng nhập *"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              className="login-input"
              placeholder="Mật khẩu *"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="fullname"
              className="login-input"
              placeholder="Họ và tên"
              value={form.fullname}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              className="login-input"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="phoneNumber"
              className="login-input"
              placeholder="Số điện thoại"
              value={form.phoneNumber}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="address"
              className="login-input"
              placeholder="Địa chỉ"
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="login-btn">
            Đăng ký
          </button>
        </form>

        <div className="login-footer">
          <p>Đã có tài khoản? <a href="/login">Đăng nhập</a></p>
        </div>
      </div>
    </div>
  );
}

