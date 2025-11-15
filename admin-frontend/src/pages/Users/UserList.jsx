import React, { useEffect, useState } from "react";
import { Button, Container, Spinner, Alert, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import { getUsers, deleteUser } from "../../api/userService";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const res = await getUsers();
      const data = Array.isArray(res.data)
        ? res.data
        : res.data?.content || [];
      setUsers(data);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setError("Không thể tải danh sách người dùng.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn chắc chắn muốn xóa user này?")) return;
    try {
      await deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
    } catch {
      alert("Không thể xóa user!");
    }
  }

  if (loading)
    return (
      <>
        <Navbar />
        <div className="d-flex justify-content-center align-items-center" style={{ height: "70vh" }}>
          <Spinner animation="border" />
        </div>
      </>
    );

  if (error)
    return (
      <>
        <Navbar />
        <Container className="mt-4 text-center">
          <Alert variant="danger">{error}</Alert>
          <Button onClick={fetchAll}>Thử lại</Button>
        </Container>
      </>
    );

  return (
    <>
      <Navbar />
      <Container className="mt-4">
        <div className="d-flex justify-content-between mb-4">
          <h3 className="fw-bold text-primary">👤 Danh sách người dùng</h3>
          <Button onClick={() => nav("/users/new")} variant="success">
            + Thêm người dùng
          </Button>
        </div>

        <Table bordered hover responsive className="align-middle shadow-sm">
          <thead className="table-primary text-center">
            <tr>
              <th>ID</th>
              <th>Họ tên</th>
              <th>Username</th>
              <th>Email</th>
              <th>Số điện thoại</th>
              <th>Vai trò</th>
              <th>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.fullname}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>{u.phoneNumber}</td>
                <td className="text-center">
                  <span className="fw-bold">{u.role}</span>
                </td>
                <td className="text-center">
                  <Button
                    size="sm"
                    variant="outline-primary"
                    className="me-2"
                    onClick={() => nav(`/users/${u.id}`)}
                  >
                    Sửa
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => handleDelete(u.id)}
                  >
                    Xóa
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
    </>
  );
}
