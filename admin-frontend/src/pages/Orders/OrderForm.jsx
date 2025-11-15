import React, { useEffect, useState } from "react";
import { Form, Button, Container, Spinner, Alert } from "react-bootstrap";
import Navbar from "../../components/layout/Navbar";
import { useNavigate, useParams } from "react-router-dom";
import { getOrderById, createOrder, updateOrder } from "../../api/orderService";

export default function OrderForm() {
  const { id } = useParams();
  const nav = useNavigate();

  const [order, setOrder] = useState({
    orderCode: "",
    orderDate: "",
    status: "PENDING",
    totalAmount: "",
    addressId: "",
    customerId: "",
  });

  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) fetchOrder();
  }, [id]);

  async function fetchOrder() {
    try {
      const res = await getOrderById(id);
      setOrder(res.data);
    } catch {
      setError("Không thể tải đơn hàng!");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (id) {
        await updateOrder(id, order);
        alert("Cập nhật đơn hàng thành công!");
      } else {
        await createOrder(order);
        alert("Tạo đơn hàng thành công!");
      }
      nav("/orders");
    } catch {
      alert("Lưu đơn hàng thất bại!");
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
          {id ? "✏️ Chỉnh sửa đơn hàng" : "➕ Tạo đơn hàng"}
        </h3>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Mã đơn hàng</Form.Label>
            <Form.Control
              type="text"
              value={order.orderCode}
              onChange={(e) => setOrder({ ...order, orderCode: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Ngày tạo</Form.Label>
            <Form.Control
              type="date"
              value={order.orderDate}
              onChange={(e) => setOrder({ ...order, orderDate: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Trạng thái</Form.Label>
            <Form.Select
              value={order.status}
              onChange={(e) => setOrder({ ...order, status: e.target.value })}
            >
              <option value="PENDING">Chờ xử lý</option>
              <option value="PROCESSING">Đang xử lý</option>
              <option value="SHIPPING">Đang giao</option>
              <option value="DONE">Hoàn thành</option>
              <option value="CANCEL">Hủy</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Tổng tiền (₫)</Form.Label>
            <Form.Control
              type="number"
              value={order.totalAmount}
              onChange={(e) =>
                setOrder({ ...order, totalAmount: parseFloat(e.target.value) })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>ID địa chỉ</Form.Label>
            <Form.Control
              type="number"
              value={order.addressId}
              onChange={(e) => setOrder({ ...order, addressId: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>ID khách hàng</Form.Label>
            <Form.Control
              type="number"
              value={order.customerId}
              onChange={(e) => setOrder({ ...order, customerId: e.target.value })}
            />
          </Form.Group>

          <div className="d-flex justify-content-between">
            <Button type="submit" variant="primary">
              💾 Lưu
            </Button>
            <Button variant="secondary" onClick={() => nav("/orders")}>
              🔙 Quay lại
            </Button>
          </div>
        </Form>
      </Container>
    </>
  );
}
