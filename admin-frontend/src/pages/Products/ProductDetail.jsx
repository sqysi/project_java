import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  createProduct,
  getProduct,
  updateProduct,
} from "../../api/productService";
import Navbar from "../../components/layout/Navbar";
import ProductForm from "./ProductForm";
import { Container, Alert } from "react-bootstrap";

export default function ProductDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id && id !== "new") {
      getProduct(id)
        .then((res) => setProduct(res.data))
        .catch(() => setError("Không thể tải sản phẩm"));
    }
  }, [id]);

  async function handleSubmit(form) {
    setLoading(true);
    try {
      if (id === "new") {
        await createProduct(form);
        alert("✅ Thêm sản phẩm thành công!");
      } else {
        await updateProduct(id, form);
        alert("✅ Cập nhật sản phẩm thành công!");
      }
      nav("/products");
    } catch {
      alert("❌ Lưu sản phẩm thất bại!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <Container className="mt-4">
        <h3 className="fw-bold text-primary mb-3">
          {id === "new" ? "➕ Thêm sản phẩm" : "✏️ Sửa sản phẩm"}
        </h3>
        {error && <Alert variant="danger">{error}</Alert>}
        <ProductForm
          initialData={product}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </Container>
    </>
  );
}
