import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { ROUTES } from '../../utils/constants';
import authService from '../../api/authService';

const AppNavbar = () => {
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();
  const isAdmin = authService.isAdmin();
  const currentUser = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <Navbar
      expand="lg"
      className="shadow-sm py-3 mb-4"
      style={{
        background: "white",
        borderRadius: "16px",
        marginTop: "20px",
        marginLeft: "20px",
        marginRight: "20px",
      }}
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to={ROUTES.HOME}
          className="fw-bold"
          style={{ fontSize: "1.5rem", color: "#0d6efd" }}
        >
          React Shop
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          {/* LEFT MENU */}
          <Nav className="me-auto">
            <Nav.Link
              as={Link}
              to={ROUTES.HOME}
              className="px-3"
              style={navItemStyle}
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to={ROUTES.PRODUCTS}
              className="px-3"
              style={navItemStyle}
            >
              Products
            </Nav.Link>

            {isAuthenticated && (
              <Nav.Link
                as={Link}
                to={ROUTES.ORDERS}
                className="px-3"
                style={navItemStyle}
              >
                Orders
              </Nav.Link>
            )}

            {isAdmin && (
              <>
                <Nav.Link
                  as={Link}
                  to={ROUTES.USERS}
                  className="px-3"
                  style={navItemStyle}
                >
                  Users
                </Nav.Link>

                {/* <Nav.Link
                  as={Link}
                  to={ROUTES.ADMIN_DASHBOARD}
                  className="px-3"
                  style={navItemStyle}
                >
                  Admin
                </Nav.Link> */}
              </>
            )}
          </Nav>

          {/* RIGHT MENU */}
          <Nav>
            {isAuthenticated ? (
              <>
                <Navbar.Text className="me-3">
                  <span style={{ color: "#6c757d" }}>Hello,</span>{" "}
                  <span className="fw-semibold">{currentUser?.username}</span>
                </Navbar.Text>

                <Button
                  variant="outline-primary"
                  onClick={handleLogout}
                  className="fw-semibold"
                  style={{
                    borderRadius: "12px",
                    padding: "6px 18px",
                    transition: "0.2s",
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link
                  as={Link}
                  to={ROUTES.LOGIN}
                  className="px-3 fw-semibold"
                  style={authLinkStyle}
                >
                  Login
                </Nav.Link>

                <Nav.Link
                  as={Link}
                  to={ROUTES.REGISTER}
                  className="px-3 fw-semibold"
                  style={authLinkStyle}
                >
                  Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

/* Styles */
const navItemStyle = {
  fontWeight: "500",
  color: "#444",
  fontSize: "1rem",
  transition: "0.25s",
};

const authLinkStyle = {
  fontWeight: "500",
  color: "#0d6efd",
  fontSize: "1rem",
  transition: "0.25s",
};

export default AppNavbar;
