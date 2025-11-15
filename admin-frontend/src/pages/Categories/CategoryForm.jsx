import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Button, Container, Spinner, Alert } from "react-bootstrap";
import Navbar from "../../components/layout/Navbar";
import {
  getCategoryById,
  createCategory,
  updateCategory,
} from "../../api/categoryService";

export default function CategoryForm() {
  const { id } = useParams();
  const nav = useNavigate();

  const [category, setCategory] = useState({
    name: "",
    slug: "",
    description: "",
  });

  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) fetchCategory();
  }, [id]);

  async function fetchCategory() {
    try {
      const res = await getCategoryById(id);
      setCategory(res.data);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setError("Không thể tải dữ liệu danh mục!");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (id) {
        await updateCategory(id, category);
        alert("✅ Cập nhật danh mục thành công!");
      } else {
        await createCategory(category);
        alert("✅ Thêm danh mục mới thành công!");
      }
      nav("/categories");
    } catch (e) {
      console.error(e);
      alert("❌ Lưu danh mục thất bại!");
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

  return (
    <>
      <Navbar />
      <Container className="mt-4" style={{ maxWidth: "600px" }}>
        <h3 className="mb-3 text-primary">
          {id ? "✏️ Chỉnh sửa danh mục" : "➕ Thêm danh mục mới"}
        </h3>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Tên danh mục</Form.Label>
            <Form.Control
              type="text"
              value={category.name}
              onChange={(e) => setCategory({ ...category, name: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Slug</Form.Label>
            <Form.Control
              type="text"
              value={category.slug}
              onChange={(e) => setCategory({ ...category, slug: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Mô tả</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={category.description}
              onChange={(e) =>
                setCategory({ ...category, description: e.target.value })
              }
            />
          </Form.Group>

          <div className="d-flex justify-content-between">
            <Button type="submit" variant="primary">
              💾 Lưu
            </Button>
            <Button variant="secondary" onClick={() => nav("/categories")}>
              🔙 Quay lại
            </Button>
          </div>
        </Form>
      </Container>
    </>
  );
}
