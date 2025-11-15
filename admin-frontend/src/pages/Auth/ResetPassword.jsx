import React, { useState, useEffect } from "react";
import "./Login.css"; 
import { useSearchParams } from "react-router-dom";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const emailFromUrl = searchParams.get("email") || "";

  // Thêm state cho bộ đếm ngược, khởi tạo là 60 giây (1 phút)
  const [countdown, setCountdown] = useState(60); 

  const [form, setForm] = useState({
    email: emailFromUrl,
    otp: "",
    newPassword: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // 🛠️ LOGIC BỘ ĐẾM NGƯỢC
  useEffect(() => {
    // Nếu countdown > 0 và chưa đặt lại mật khẩu thành công, bắt đầu đếm ngược
    if (countdown > 0 && !success) {
      // Thiết lập interval chạy mỗi 1000ms (1 giây)
      const timer = setInterval(() => {
        setCountdown((prevCount) => prevCount - 1);
      }, 1000);

      // Hàm cleanup: Xóa interval khi component unmount hoặc khi dependency thay đổi
      return () => clearInterval(timer);
    } 
    // Nếu countdown về 0, bạn có thể xử lý việc hết hạn OTP ở đây (ví dụ: hiển thị nút Gửi lại)
    else if (countdown === 0) {
        // Có thể thêm logic thông báo OTP hết hạn
    }
  }, [countdown, success]); // Dependency: Chạy lại khi countdown hoặc success thay đổi

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/reset-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error("Reset password failed");
      }

      setSuccess("🎉 Mật khẩu đã được đặt lại thành công!");
      // Khi thành công, dừng bộ đếm ngược
      setCountdown(0); 

    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("❌ OTP hoặc email không chính xác. Vui lòng thử lại.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Đặt lại mật khẩu</h2>
        <p className="login-subtitle">
          Nhập email, mã OTP và mật khẩu mới để hoàn tất 🔐
        </p>
        
        {/* HIỂN THỊ THỜI GIAN CÓ HIỆU LỰC CỦA OTP */}
        {!success && (
            <p className="otp-timer" style={{ textAlign: 'center', marginBottom: '15px', color: countdown > 10 ? '#28a745' : '#dc3545', fontWeight: 'bold' }}>
                {countdown > 0 
                    ? `⏳ Mã OTP có hiệu lực trong: ${countdown} giây`
                    : "⏱️ Mã OTP đã hết hạn. Vui lòng quay lại trang Quên mật khẩu để gửi lại."}
            </p>
        )}

        {error && <p className="login-error">{error}</p>}
        {success && <p className="login-success">{success}</p>}

        <form onSubmit={handleSubmit} className="login-form">
          {/* ... Các trường Email, OTP, NewPassword ... */}
          
          <div className="form-group">
            <input
              type="email"
              name="email"
              className="login-input"
              placeholder="Email đã dùng để nhận OTP"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="otp"
              className="login-input"
              placeholder="Mã OTP"
              value={form.otp}
              onChange={handleChange}
              required
              // Vô hiệu hóa input OTP khi bộ đếm về 0
              disabled={countdown === 0} 
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="newPassword"
              className="login-input"
              placeholder="Mật khẩu mới"
              value={form.newPassword}
              onChange={handleChange}
              required
              // Vô hiệu hóa input Mật khẩu mới khi bộ đếm về 0
              disabled={countdown === 0}
            />
          </div>
          
          <button type="submit" className="login-btn" disabled={countdown === 0}>
            Cập nhật mật khẩu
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