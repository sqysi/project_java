import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Button, Container, Spinner, Alert } from "react-bootstrap";
import Navbar from "../../components/layout/Navbar";
import { getBrandById, createBrand, updateBrand } from "../../api/brandService";

export default function BrandForm() {
  const { id } = useParams();
  const nav = useNavigate();

  const [brand, setBrand] = useState({
    name: "",
    logoUrl: "",
  });

  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) fetchBrand();
  }, [id]);

  async function fetchBrand() {
    try {
      const res = await getBrandById(id);
      setBrand(res.data);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setError("Không thể tải dữ liệu thương hiệu!");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (id) {
        await updateBrand(id, brand);
        alert("✅ Cập nhật thương hiệu thành công!");
      } else {
        await createBrand(brand);
        alert("✅ Thêm thương hiệu mới thành công!");
      }
      nav("/brands");
    } catch (e) {
      console.error(e);
      alert("❌ Lưu thương hiệu thất bại!");
    }
  }

  if (loading)
    return (
      <>
        <Navbar />
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: "70vh" }}
        >
          <Spinner animation="border" />
        </div>
      </>
    );

  return (
    <>
      <Navbar />
      <Container className="mt-4" style={{ maxWidth: "600px" }}>
        <h3 className="mb-3 text-primary">
          {id ? "✏️ Chỉnh sửa thương hiệu" : "➕ Thêm thương hiệu mới"}
        </h3>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Tên thương hiệu</Form.Label>
            <Form.Control
              type="text"
              value={brand.name}
              onChange={(e) => setBrand({ ...brand, name: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Logo URL</Form.Label>
            <Form.Control
              type="text"
              value={brand.logoUrl}
              onChange={(e) => setBrand({ ...brand, logoUrl: e.target.value })}
            />
          </Form.Group>

          <div className="d-flex justify-content-between">
            <Button type="submit" variant="primary">
              💾 Lưu
            </Button>
            <Button variant="secondary" onClick={() => nav("/brands")}>
              🔙 Quay lại
            </Button>
          </div>
        </Form>
      </Container>
    </>
  );
}
