import { useState } from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import headerVideo from "../assets/vecteezy_cute-coffee-icon-logo-animation-with-liquid-particles-on_18991946.mp4";
import "./Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user")) || null;
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

  const scrollToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop / Tablet Navbar */}
      <Navbar expand="lg" fixed="top" className="navbar-video d-none d-lg-flex px-3">
        <Container className="d-flex align-items-center justify-content-between">
          {/* LEFT LINKS */}
          <Nav className="left-links d-flex align-items-center gap-3 flex-grow-1 justify-content-start">
            <Nav.Link onClick={() => scrollToSection("home")}>Home</Nav.Link>
            <Nav.Link onClick={() => scrollToSection("menu")}>Menu</Nav.Link>
          </Nav>

          {/* CENTER LOGO VIDEO */}
          <div className="navbar-logo-container mx-3">
            <video autoPlay loop muted playsInline className="navbar-logo-video">
              <source src={headerVideo} type="video/mp4" />
            </video>
          </div>

          {/* RIGHT LINKS */}
          <Nav className="right-links d-flex align-items-center gap-3 flex-grow-1 justify-content-end">
            <Nav.Link onClick={() => scrollToSection("reviews")}>Reviews</Nav.Link>
            <Nav.Link onClick={() => scrollToSection("gallery")}>Gallery</Nav.Link>
            <LinkContainer to="/cart"><Nav.Link>Cart</Nav.Link></LinkContainer>

            {!user && (
              <>
                <LinkContainer to="/login"><Nav.Link>Login</Nav.Link></LinkContainer>
                <LinkContainer to="/register"><Nav.Link>Register</Nav.Link></LinkContainer>
              </>
            )}

            {user && !user.isAdmin && (
              <NavDropdown title={user.name} id="user-dropdown">
                <LinkContainer to="/admin/products"><NavDropdown.Item>Products</NavDropdown.Item></LinkContainer>
                <LinkContainer to="/admin/add-product"><NavDropdown.Item>Add Product</NavDropdown.Item></LinkContainer>
                <LinkContainer to="/admin/orders"><NavDropdown.Item>Orders</NavDropdown.Item></LinkContainer>
                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Container>
      </Navbar>

      {/* Mobile Navbar */}
      <div className="mobile-header d-lg-none">
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</div>

        <div className={`slide-menu ${menuOpen ? "open" : ""}`}>
          <div className="menu-header">
            <video autoPlay loop muted playsInline className="menu-logo-video">
              <source src={headerVideo} type="video/mp4" />
            </video>
          </div>
          <nav className="slide-nav">
            <Nav.Link onClick={() => { scrollToSection("home"); setMenuOpen(false); }}>Home</Nav.Link>
            <Nav.Link onClick={() => { scrollToSection("menu"); setMenuOpen(false); }}>Menu</Nav.Link>
            <Nav.Link onClick={() => { scrollToSection("reviews"); setMenuOpen(false); }}>Reviews</Nav.Link>
            <Nav.Link onClick={() => { scrollToSection("gallery"); setMenuOpen(false); }}>Gallery</Nav.Link>
            <LinkContainer to="/cart"><Nav.Link onClick={() => setMenuOpen(false)}>Cart</Nav.Link></LinkContainer>
            {!user && <>
              <LinkContainer to="/login"><Nav.Link onClick={() => setMenuOpen(false)}>Login</Nav.Link></LinkContainer>
              <LinkContainer to="/register"><Nav.Link onClick={() => setMenuOpen(false)}>Register</Nav.Link></LinkContainer>
            </>}
          </nav>
        </div>

        {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)}></div>}
      </div>
    </>
  );
}
