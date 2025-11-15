import React, { useEffect, useState } from "react";
import {
  Button,
  Container,
  Spinner,
  Alert,
  Table,
} from "react-bootstrap";
import { getCategories, deleteCategory } from "../../api/categoryService";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function fetch() {
    setLoading(true);
    try {
      const res = await getCategories();
      const data = Array.isArray(res.data) ? res.data : res.data?.content || [];
      setCategories(data);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setError("Không thể tải danh sách danh mục.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetch();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa danh mục này?")) return;
    try {
      await deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch {
      alert("Không thể xóa danh mục này!");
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
        <Container className="text-center mt-5">
          <Alert variant="danger">{error}</Alert>
          <Button onClick={fetch}>Thử lại</Button>
        </Container>
      </>
    );

  return (
    <>
      <Navbar />
      <Container className="mt-4">
        <div className="d-flex justify-content-between mb-4">
          <h3 className="fw-bold text-primary">📂 Danh sách danh mục</h3>
          <Button onClick={() => nav("/categories/new")} variant="success">
            + Thêm mới
          </Button>
        </div>

        <Table bordered hover responsive className="align-middle shadow-sm">
          <thead className="table-primary text-center">
            <tr>
              <th>ID</th>
              <th>Tên danh mục</th>
              <th>Slug</th>
              <th>Mô tả</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.slug}</td>
                <td>{c.description || "—"}</td>
                <td className="text-center">
                  <Button
                    size="sm"
                    variant="outline-primary"
                    onClick={() => nav(`/categories/${c.id}`)}
                    className="me-2"
                  >
                    Sửa
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => handleDelete(c.id)}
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
