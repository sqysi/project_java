import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ROUTES } from "../utils/constants";
import Layout from "./../components/layout/Layout";

const Dashboard = () => {
  return (
    <Layout>
      <Container>
        <h1 className="mb-4 text-primary fw-bold text-center">Admin Dashboard</h1>
        <p className="lead mb-5 text-center text-muted">
          Quản lý toàn bộ hệ thống React Shop
        </p>

        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 shadow-lg border-0 rounded-4 admin-card-hover">
              <Card.Body className="text-center p-4">
                <div className="admin-icon mb-3">
                  <i className="fas fa-users fa-3x text-primary"></i>
                </div>
                <Card.Title className="fw-bold fs-4">Quản lý Users</Card.Title>
                <Card.Text className="text-muted mb-4">
                  Xem, thêm, sửa, xóa người dùng và admin
                </Card.Text>
                <Button as={Link} to={ROUTES.USERS} variant="primary" className="px-4 rounded-pill shadow-sm">
                  Quản lý Users
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-lg border-0 rounded-4 admin-card-hover">
              <Card.Body className="text-center p-4">
                <div className="admin-icon mb-3">
                  <i className="fas fa-box fa-3x text-success"></i>
                </div>
                <Card.Title className="fw-bold fs-4">Quản lý Sản phẩm</Card.Title>
                <Card.Text className="text-muted mb-4">
                  Thêm, sửa, xóa sản phẩm và quản lý kho
                </Card.Text>
                <Button as={Link} to="/products" variant="success" className="px-4 rounded-pill shadow-sm">
                  Quản lý Sản phẩm
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-lg border-0 rounded-4 admin-card-hover">
              <Card.Body className="text-center p-4">
                <div className="admin-icon mb-3">
                  <i className="fas fa-tags fa-3x text-warning"></i>
                </div>
                <Card.Title className="fw-bold fs-4">Quản lý Danh mục</Card.Title>
                <Card.Text className="text-muted mb-4">
                  Xem, thêm, sửa, xóa danh mục của sản phẩm
                </Card.Text>
                <Button as={Link} to="/categories" variant="warning" className="px-4 rounded-pill shadow-sm">
                  Quản lý Categories
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-lg border-0 rounded-4 admin-card-hover">
              <Card.Body className="text-center p-4">
                <div className="admin-icon mb-3">
                  <i className="fas fa-shopping-cart fa-3x text-info"></i>
                </div>
                <Card.Title className="fw-bold fs-4">Quản lý Orders</Card.Title>
                <Card.Text className="text-muted mb-4">
                  Xem và quản lý đơn hàng của khách hàng
                </Card.Text>
                <Button as={Link} to={ROUTES.ORDERS} variant="info" className="px-4 rounded-pill shadow-sm">
                  Quản lý Orders
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-lg border-0 rounded-4 admin-card-hover">
              <Card.Body className="text-center p-4">
                <div className="admin-icon mb-3">
                  <i className="fas fa-user-plus fa-3x text-danger"></i>
                </div>
                <Card.Title className="fw-bold fs-4">Thêm Admin</Card.Title>
                <Card.Text className="text-muted mb-4">
                  Tạo tài khoản admin mới cho hệ thống
                </Card.Text>
                <Button as={Link} to={ROUTES.REGISTER_ADMIN} variant="danger" className="px-4 rounded-pill shadow-sm">
                  Thêm Admin
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
};

export default Dashboard;
