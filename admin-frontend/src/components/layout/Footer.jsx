import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer
      className="shadow-sm py-5 mt-5"
      style={{
        background: "white",
        borderRadius: "16px",
        marginLeft: "20px",
        marginRight: "20px",
        marginBottom: "20px"
      }}
    >
      <Container>
        <Row className="mb-4">
          {/* Brand */}
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="fw-bold mb-3" style={{ color: "#0d6efd" }}>
              React Shop
            </h5>

            <p style={{ color: "#6c757d", lineHeight: "1.6" }}>
              Your one-stop shop for quality products at competitive prices.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={3} className="mb-4 mb-md-0">
            <h6 className="fw-semibold mb-3" style={{ color: "#0d6efd" }}>
              Quick Links
            </h6>

            <ul style={{ listStyle: "none", padding: 0 }}>
              <FooterLink text="Home" href="/" />
              <FooterLink text="Products" href="/products" />
              <FooterLink text="Login" href="/login" />
              <FooterLink text="Register" href="/register" />
            </ul>
          </Col>

          {/* Contact */}
          <Col md={3} className="mb-4 mb-md-0">
            <h6 className="fw-semibold mb-3" style={{ color: "#0d6efd" }}>
              Contact Us
            </h6>

            <ul style={{ listStyle: "none", padding: 0, color: "#6c757d" }}>
              <li className="mb-2">Email: info@reactshop.com</li>
              <li className="mb-2">Phone: +1 (123) 456-7890</li>
              <li className="mb-2">Address: 123 React St, Web City</li>
            </ul>
          </Col>

          {/* Social */}
          <Col md={2}>
            <h6 className="fw-semibold mb-3" style={{ color: "#0d6efd" }}>
              Follow Us
            </h6>

            <div className="d-flex flex-column">
              <FooterLink text="Facebook" href="https://facebook.com" />
              <FooterLink text="Twitter" href="https://twitter.com" />
              <FooterLink text="Instagram" href="https://instagram.com" />
            </div>
          </Col>
        </Row>

        {/* Divider */}
        <hr />

        {/* Copyright */}
        <div className="text-center" style={{ color: "#6c757d" }}>
          <p className="mb-0">
            &copy; {new Date().getFullYear()} React Shop. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};

const FooterLink = ({ text, href }) => (
  <li className="mb-2">
    <a
      href={href}
      style={{
        textDecoration: "none",
        color: "#495057",
        transition: "0.2s",
        fontWeight: "500"
      }}
      onMouseEnter={(e) => (e.target.style.color = "#0d6efd")}
      onMouseLeave={(e) => (e.target.style.color = "#495057")}
    >
      {text}
    </a>
  </li>
);

export default Footer;
