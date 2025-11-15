import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Button, Container, Spinner, Alert } from "react-bootstrap";
import Navbar from "../../components/layout/Navbar";
import { getCustomerById, createCustomer, updateCustomer } from "../../api/customerService";

export default function CustomerForm() {
  const { id } = useParams();
  const nav = useNavigate();

  const [customer, setCustomer] = useState({
    username: "",
    fullName: "",
    email: "",
    phone: "",
    active: true,
    avatarUrl: "",
  });

  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState("");

  useEffect(() => { if (id) fetchCustomer(); }, [id]);

  async function fetchCustomer() {
    try {
      const res = await getCustomerById(id);
      setCustomer(res.data);
    } catch {
      setError("Không thể tải dữ liệu khách hàng!");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (id) {
        await updateCustomer(id, customer);
        alert("✅ Cập nhật khách hàng thành công!");
      } else {
        await createCustomer(customer);
        alert("✅ Thêm khách hàng mới thành công!");
      }
      nav("/customers");
    } catch {
      alert("❌ Lưu khách hàng thất bại!");
    }
  }

  if (loading) return <Loading />;

  return (
    <>
      <Navbar />
      <Container className="mt-4" style={{ maxWidth: "600px" }}>
        <h3 className="mb-3 text-primary">{id ? "✏️ Chỉnh sửa khách hàng" : "➕ Thêm khách hàng mới"}</h3>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Tên đăng nhập</Form.Label>
            <Form.Control
              type="text"
              value={customer.username}
              onChange={(e) => setCustomer({ ...customer, username: e.target.value })}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Họ tên</Form.Label>
            <Form.Control
              type="text"
              value={customer.fullName}
              onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={customer.email}
              onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Điện thoại</Form.Label>
            <Form.Control
              type="text"
              value={customer.phone}
              onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              label="Kích hoạt"
              checked={customer.active}
              onChange={(e) => setCustomer({ ...customer, active: e.target.checked })}
            />
          </Form.Group>

          <div className="d-flex justify-content-between">
            <Button type="submit" variant="primary">💾 Lưu</Button>
            <Button variant="secondary" onClick={() => nav("/customers")}>🔙 Quay lại</Button>
          </div>
        </Form>
      </Container>
    </>
  );
}

function Loading() {
  return (
    <>
      <Navbar />
      <div className="d-flex justify-content-center align-items-center" style={{ height: "70vh" }}>
        <Spinner animation="border" />
      </div>
    </>
  );
}
