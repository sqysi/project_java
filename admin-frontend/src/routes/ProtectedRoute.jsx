// src/routes/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // ⏳ Trong khi đang load user từ localStorage
  if (loading) {
    return <div>Loading...</div>;
  }

  // 🚫 Nếu không có user hoặc token thì chặn
  const token = localStorage.getItem("token");
  if (!user || !token) {
    console.warn("🚫 Chưa đăng nhập, chuyển hướng tới /login");
    return <Navigate to="/login" replace />;
  }

  // ✅ Có user + token thì render bình thường
  return children;
}
