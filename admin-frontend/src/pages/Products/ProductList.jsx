import React, { useEffect, useState } from "react";
import {
  Button,
  Container,
  Spinner,
  Alert,
  Table,
  Image,
} from "react-bootstrap";
import { getProducts, deleteProduct } from "../../api/productService";
import { getCategories } from "../../api/categoryService";
import { getBrands } from "../../api/brandService";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    setLoading(true);
    try {
      const [productRes,] = await Promise.all([
        getProducts(),
        getCategories(),
        getBrands(),
      ]);

      const productData = Array.isArray(productRes.data)
        ? productRes.data
        : productRes.data?.content || [];

      setProducts(productData);
    } catch (e) {
      console.error(e);
      setError("Không thể tải danh sách sản phẩm.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Không thể xóa sản phẩm này!");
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

  if (error)
    return (
      <>
        <Navbar />
        <Container className="text-center mt-5">
          <Alert variant="danger">{error}</Alert>
          <Button onClick={fetchAll}>Thử lại</Button>
        </Container>
      </>
    );

  return (
    <>
      <Navbar />
      <Container style={{ boxSizing: "unset"}} className="mt-4">
        <div className="d-flex justify-content-between mb-4">
          <h3 className="fw-bold text-primary">📦 Danh sách sản phẩm</h3>
          <Button onClick={() => nav("/products/new")} variant="success">
            + Thêm mới
          </Button>
        </div>

        <Table bordered hover responsive className="align-middle shadow-sm">
          <thead className="table-primary text-center">
            <tr>
              <th>ID</th>
              <th>Hình ảnh</th>
              <th>Tên sản phẩm</th>
              <th>Giá</th>
              <th>Tồn kho</th>
              <th>Danh mục</th>
              <th>Thương hiệu</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td className="text-center">
                  {p.imageUrl ? (
                    <Image
                      src={p.imageUrl}
                      alt={p.name}
                      style={{ width: 60, height: 60, objectFit: "cover" }}
                    />
                  ) : (
                    <span className="text-muted">Không có</span>
                  )}
                </td>
                <td>{p.name}</td>
                <td className="text-success fw-bold">
                  {p.price?.toLocaleString("vi-VN")}₫
                </td>
                <td className="text-center">{p.stock}</td>
                <td>{p.categoryName || "—"}</td>
                <td>{p.brandName || "—"}</td>
                <td className="text-center">
                  {p.active ? (
                    <span className="text-success fw-semibold">Hoạt động</span>
                  ) : (
                    <span className="text-danger fw-semibold">Ẩn</span>
                  )}
                </td>
                <td className="text-center">
                  <Button
                    size="sm"
                    variant="outline-primary"
                    onClick={() => nav(`/products/${p.id}`)}
                    className="me-2"
                  >
                    Sửa
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => handleDelete(p.id)}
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
