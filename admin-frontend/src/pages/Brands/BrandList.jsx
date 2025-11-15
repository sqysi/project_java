import React, { useEffect, useState } from "react";
import {
  Button,
  Container,
  Spinner,
  Alert,
  Table,
} from "react-bootstrap";
import { getBrands, deleteBrand } from "../../api/brandService";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

export default function BrandList() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function fetch() {
    setLoading(true);
    try {
      const res = await getBrands();
      const data = Array.isArray(res.data) ? res.data : res.data?.content || [];
      setBrands(data);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setError("Không thể tải danh sách thương hiệu.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetch();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa thương hiệu này?")) return;
    try {
      await deleteBrand(id);
      setBrands((prev) => prev.filter((b) => b.id !== id));
    } catch {
      alert("Không thể xóa thương hiệu này!");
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
          <Button onClick={fetch}>Thử lại</Button>
        </Container>
      </>
    );

  return (
    <>
      <Navbar />
      <Container className="mt-4">
        <div className="d-flex justify-content-between mb-4">
          <h3 className="fw-bold text-primary">🏷️ Danh sách thương hiệu</h3>
          <Button onClick={() => nav("/brands/new")} variant="success">
            + Thêm mới
          </Button>
        </div>

        <Table bordered hover responsive className="align-middle shadow-sm">
          <thead className="table-primary text-center">
            <tr>
              <th>ID</th>
              <th>Tên thương hiệu</th>
              <th>Logo</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {brands.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.name}</td>
                <td className="text-center">
                  {b.logoUrl ? (
                    <img
                      src={b.logoUrl}
                      alt={b.name}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "contain",
                        borderRadius: "8px",
                      }}
                    />
                  ) : (
                    "—"
                  )}
                </td>
                <td className="text-center">
                  <Button
                    size="sm"
                    variant="outline-primary"
                    onClick={() => nav(`/brands/${b.id}`)}
                    className="me-2"
                  >
                    Sửa
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => handleDelete(b.id)}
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
