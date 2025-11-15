import React, { useEffect, useState } from "react";
import { Button, Container, Spinner, Alert, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import { getOrders, deleteOrder } from "../../api/orderService";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const res = await getOrders();
      const data = Array.isArray(res.data)
        ? res.data
        : res.data?.content || [];
      setOrders(data);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setError("Không thể tải danh sách đơn hàng.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa đơn hàng này?")) return;

    try {
      await deleteOrder(id);
      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch {
      alert("Không thể xóa đơn hàng!");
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
          <h3 className="fw-bold text-primary">📄 Danh sách đơn hàng</h3>
          <Button onClick={() => nav("/orders/new")} variant="success">
            + Tạo đơn hàng
          </Button>
        </div>

        <Table bordered hover responsive className="align-middle shadow-sm">
          <thead className="table-primary text-center">
            <tr>
              <th>ID</th>
              <th>Mã đơn</th>
              <th>Ngày tạo</th>
              <th>Trạng thái</th>
              <th>Tổng tiền</th>
              <th>Địa chỉ</th>
              <th>Khách hàng</th>
              <th>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td className="fw-bold">{o.orderCode}</td>
                <td>{o.orderDate}</td>
                <td className="text-center">
                  <span className={o.status === "DONE" ? "text-success" : "text-warning"}>
                    {o.status}
                  </span>
                </td>
                <td className="text-success fw-bold">
                  {o.totalAmount?.toLocaleString("vi-VN")}₫
                </td>
                <td>{o.addressId}</td>
                <td>{o.customerId}</td>
                <td className="text-center">
                  <Button
                    size="sm"
                    variant="outline-primary"
                    className="me-2"
                    onClick={() => nav(`/orders/${o.id}`)}
                  >
                    Sửa
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => handleDelete(o.id)}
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
