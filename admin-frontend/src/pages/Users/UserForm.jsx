import React, { useEffect, useState } from "react";
import { Form, Button, Container, Spinner, Alert } from "react-bootstrap";
import Navbar from "../../components/layout/Navbar";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById, createUser, updateUser } from "../../api/userService";

export default function UserForm() {
  const { id } = useParams();
  const nav = useNavigate();

  const [user, setUser] = useState({
    fullname: "",
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "USER",
  });

  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) fetchUser();
  }, [id]);

  async function fetchUser() {
    try {
      const res = await getUserById(id);
      setUser({ ...res.data, password: "" });
    } catch {
      setError("Không thể tải dữ liệu người dùng!");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (id) {
        await updateUser(id, user);
        alert("Cập nhật thành công!");
      } else {
        await createUser(user);
        alert("Thêm người dùng thành công!");
      }
      nav("/users");
    } catch {
      alert("Lưu thất bại!");
    }
  }

  if (loading)
    return (
      <>
        <Navbar />
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
          <Spinner animation="border" />
        </div>
      </>
    );

  return (
    <>
      <Navbar />
      <Container className="mt-4" style={{ maxWidth: "600px" }}>
        <h3 className="mb-3 text-primary">
          {id ? "✏️ Chỉnh sửa người dùng" : "➕ Thêm người dùng"}
        </h3>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Họ và tên</Form.Label>
            <Form.Control
              type="text"
              value={user.fullname}
              onChange={(e) => setUser({ ...user, fullname: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Số điện thoại</Form.Label>
            <Form.Control
              type="text"
              value={user.phoneNumber}
              onChange={(e) => setUser({ ...user, phoneNumber: e.target.value })}
            />
          </Form.Group>

          {!id && (
            <Form.Group className="mb-3">
              <Form.Label>Mật khẩu</Form.Label>
              <Form.Control
                type="password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3">
            <Form.Label>Vai trò</Form.Label>
            <Form.Select
              value={user.role}
              onChange={(e) => setUser({ ...user, role: e.target.value })}
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </Form.Select>
          </Form.Group>

          <div className="d-flex justify-content-between">
            <Button type="submit" variant="primary">💾 Lưu</Button>
            <Button variant="secondary" onClick={() => nav("/users")}>
              🔙 Quay lại
            </Button>
          </div>
        </Form>
      </Container>
    </>
  );
}
