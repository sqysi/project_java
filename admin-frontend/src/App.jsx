import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Login from "./pages/Auth/Login";
import Dashboard from "./pages/Dashboard";
import ProductList from "./pages/Products/ProductList";
import ProductForm from "./pages/Products/ProductForm";
import ProtectedRoute from "./routes/ProtectedRoute";
import ProtectedAdminRoute from "./routes/ProtectedAdminRoute";
import CategoryList from "./pages/Categories/CategoryList";
import CategoryForm from "./pages/Categories/CategoryForm";
import BrandList from "./pages/Brands/BrandList";
import BrandForm from "./pages/Brands/BrandForm";
import CustomerList from "./pages/Customers/CustomerList";
import CustomerForm from "./pages/Customers/CustomerForm";

import Forbidden403 from "./pages/Error/Forbidden403";
import OrderList from "./pages/Orders/OrderList";
import OrderForm from "./pages/Orders/OrderForm";
import UserForm from "./pages/Users/UserForm";
import UserList from "./pages/Users/UserList";
import RegisterAdmin from "./pages/Auth/RegisterAdmin";
import Register from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          <Route path="/403" element={<Forbidden403 />} />

          {/* USER có thể xem */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/products"
            element={
              <ProtectedRoute>
                <ProductList />
              </ProtectedRoute>
            }
          />

          {/* ADMIN mới được CRUD */}
          <Route
            path="/products/new"
            element={
              <ProtectedAdminRoute>
                <ProductForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProtectedAdminRoute>
                <ProductForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/categories"
            element={
              <ProtectedRoute>
                <CategoryList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/categories/new"
            element={
              <ProtectedAdminRoute>
                <CategoryForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/categories/:id"
            element={
              <ProtectedAdminRoute>
                <CategoryForm />
              </ProtectedAdminRoute>
            }
          />

          <Route
            path="/brands"
            element={
              <ProtectedRoute>
                <BrandList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/brands/new"
            element={
              <ProtectedAdminRoute>
                <BrandForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/brands/:id"
            element={
              <ProtectedAdminRoute>
                <BrandForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/customers"
            element={
              <ProtectedRoute>
                <CustomerList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customers/new"
            element={
              <ProtectedAdminRoute>
                <CustomerForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/customers/:id"
            element={
              <ProtectedAdminRoute>
                <CustomerForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <OrderList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/new"
            element={
              <ProtectedAdminRoute>
                <OrderForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/orders/:id"
            element={
              <ProtectedAdminRoute>
                <OrderForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedAdminRoute>
                <UserList />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/users/new"
            element={
              <ProtectedAdminRoute>
                <UserForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/users/:id"
            element={
              <ProtectedAdminRoute>
                <UserForm />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/register-admin"
            element={
              <ProtectedAdminRoute>
                <RegisterAdmin />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
