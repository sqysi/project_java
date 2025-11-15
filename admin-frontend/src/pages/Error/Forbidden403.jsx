import React from "react";
import { useNavigate } from "react-router-dom";
import "./Forbidden403.css";

export default function Forbidden403() {
  const navigate = useNavigate();

  return (
    <div className="forbidden-container">
      <div className="forbidden-card">
        <h1 className="forbidden-title">403</h1>
        <h2 className="forbidden-text">Truy cập bị từ chối 🚫</h2>
        <p className="forbidden-desc">
          Bạn không có quyền truy cập vào trang này.<br />
          Vui lòng liên hệ quản trị viên nếu bạn nghĩ đây là lỗi.
        </p>
        <button
          className="forbidden-btn"
          onClick={() => navigate("/")}
        >
          Quay về trang chủ
        </button>
      </div>
    </div>
  );
}
