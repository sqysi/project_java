import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedAdminRoute({ children }) {
  const { user } = useAuth();

  // Nếu chưa đăng nhập
  if (!user || !localStorage.getItem("token")) {
    console.warn("🚫 Chưa đăng nhập, chuyển hướng tới /login");
    return <Navigate to="/login" replace />;
  }

  // Nếu không phải admin
  if (user.role !== "ADMIN") {
    console.warn("🚫 Không có quyền truy cập (403)");
    return <Navigate to="/403" replace />;
  }

  return children;
}
