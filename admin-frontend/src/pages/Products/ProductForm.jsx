import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Form,
  Button,
  Container,
  Spinner,
  Alert,
  Image,
} from "react-bootstrap";
import Navbar from "../../components/layout/Navbar";
import {
  getProductById,
  createProduct,
  updateProduct,
  uploadProductImage,
} from "../../api/productService";
import { getCategories } from "../../api/categoryService";
import { getBrands } from "../../api/brandService";

export default function ProductForm() {
  const { id } = useParams();
  const nav = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    stock: "",
    imageUrl: "",
    category: { id: "" },
    brand: { id: "" },
    active: true,
  });

  const [file, setFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState("");

  // 🚀 Tải dữ liệu ban đầu
  useEffect(() => {
    fetchCategories();
    fetchBrands();
    if (id) fetchProduct();
  }, [id]);

  async function fetchCategories() {
    try {
      const res = await getCategories();
      const data = Array.isArray(res.data) ? res.data : res.data?.content || [];
      setCategories(data);
    } catch {
      console.error("Không thể tải danh sách danh mục!");
    }
  }

  async function fetchBrands() {
    try {
      const res = await getBrands();
      const data = Array.isArray(res.data) ? res.data : res.data?.content || [];
      setBrands(data);
    } catch {
      console.error("Không thể tải danh sách thương hiệu!");
    }
  }

  async function fetchProduct() {
    try {
      const res = await getProductById(id);
      setProduct(res.data);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setError("Không thể tải dữ liệu sản phẩm!");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      // ✅ Tạo payload đúng format backend cần
      const payload = {
        ...product,
        categoryId: product.category?.id || null,
        brandId: product.brand?.id || null,
      };

      let savedProduct;

      if (id) {
        savedProduct = await updateProduct(id, payload);
        alert("✅ Cập nhật sản phẩm thành công!");
      } else {
        savedProduct = await createProduct(payload);
        alert("✅ Thêm sản phẩm mới thành công!");
      }

      // 📸 Nếu có file ảnh thì upload
      const productId = id || savedProduct.data.id;
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        await uploadProductImage(productId, formData);
        alert("📸 Ảnh đã được tải lên thành công!");
      }

      nav("/products");
    } catch (e) {
      console.error(e);
      alert("❌ Lưu sản phẩm thất bại!");
    }
  }

  if (loading)
    return (
      <>
        <Navbar />
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "60vh" }}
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
          {id ? "✏️ Chỉnh sửa sản phẩm" : "➕ Thêm sản phẩm mới"}
        </h3>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Tên sản phẩm</Form.Label>
            <Form.Control
              type="text"
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Slug</Form.Label>
            <Form.Control
              type="text"
              value={product.slug}
              onChange={(e) => setProduct({ ...product, slug: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Mô tả</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Giá (₫)</Form.Label>
            <Form.Control
              type="number"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, price: parseFloat(e.target.value) })
              }
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Tồn kho</Form.Label>
            <Form.Control
              type="number"
              value={product.stock}
              onChange={(e) =>
                setProduct({ ...product, stock: parseInt(e.target.value) })
              }
            />
          </Form.Group>

          {/* 🧩 Danh mục */}
          <Form.Group className="mb-3">
            <Form.Label>Danh mục</Form.Label>
            <Form.Select
              value={product.category?.id || ""}
              onChange={(e) =>
                setProduct({
                  ...product,
                  category: { id: e.target.value },
                })
              }
              required
            >
              <option value="">-- Chọn danh mục --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* 🏷️ Thương hiệu */}
          <Form.Group className="mb-3">
            <Form.Label>Thương hiệu</Form.Label>
            <Form.Select
              value={product.brand?.id || ""}
              onChange={(e) =>
                setProduct({
                  ...product,
                  brand: { id: e.target.value },
                })
              }
              required
            >
              <option value="">-- Chọn thương hiệu --</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* 📸 Ảnh */}
          <Form.Group className="mb-3">
            <Form.Label>Ảnh sản phẩm</Form.Label>
            {product.imageUrl && (
              <div className="mb-2">
                <Image
                  src={product.imageUrl}
                  alt="Product"
                  thumbnail
                  style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "cover",
                  }}
                />
              </div>
            )}
            <Form.Control
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
            />
            {file && <small className="text-muted">Ảnh mới: {file.name}</small>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              label="Kích hoạt sản phẩm"
              checked={product.active}
              onChange={(e) =>
                setProduct({ ...product, active: e.target.checked })
              }
            />
          </Form.Group>

          <div className="d-flex justify-content-between">
            <Button type="submit" variant="primary">
              💾 Lưu
            </Button>
            <Button variant="secondary" onClick={() => nav("/products")}>
              🔙 Quay lại
            </Button>
          </div>
        </Form>
      </Container>
    </>
  );
}
