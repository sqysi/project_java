import React, { useEffect, useState } from "react";
import { Button, Container, Spinner, Alert, Table } from "react-bootstrap";
import { getCustomers, deleteCustomer } from "../../api/customerService";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function fetchData() {
    setLoading(true);
    try {
      const res = await getCustomers();
      setCustomers(res.data);
    } catch {
      setError("Không thể tải danh sách khách hàng.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []);

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa khách hàng này?")) return;
    try {
      await deleteCustomer(id);
      setCustomers(prev => prev.filter(c => c.id !== id));
    } catch {
      alert("Không thể xóa khách hàng!");
    }
  }

  if (loading) return <Loading />;
  if (error) return <Error message={error} retry={fetchData} />;

  return (
    <>
      <Navbar />
      <Container className="mt-4">
        <div className="d-flex justify-content-between mb-4">
          <h3 className="fw-bold text-primary">👤 Danh sách khách hàng</h3>
          <Button onClick={() => nav("/customers/new")} variant="success">+ Thêm mới</Button>
        </div>
        <Table bordered hover responsive className="align-middle shadow-sm">
          <thead className="table-primary text-center">
            <tr>
              <th>ID</th>
              <th>Họ tên</th>
              <th>Email</th>
              <th>Điện thoại</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.fullName}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.active ? "✅ Hoạt động" : "❌ Khóa"}</td>
                <td className="text-center">
                  <Button size="sm" variant="outline-primary" onClick={() => nav(`/customers/${c.id}`)}>Sửa</Button>{" "}
                  <Button size="sm" variant="outline-danger" onClick={() => handleDelete(c.id)}>Xóa</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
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

function Error({ message, retry }) {
  return (
    <>
      <Navbar />
      <Container className="text-center mt-5">
        <Alert variant="danger">{message}</Alert>
        <Button onClick={retry}>Thử lại</Button>
      </Container>
    </>
  );
}
