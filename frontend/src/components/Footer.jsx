import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Facebook, Instagram, Youtube } from "react-feather";
import footerVideo from "../assets/vecteezy_cute-coffee-icon-logo-animation-with-liquid-particles-on_18991946.mp4";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">
      <Container className="py-5">
        <Row className="align-items-center text-center text-md-start">
          {/* Left column: video logo */}
          <Col md={4} className="mb-4 mb-md-0 d-flex justify-content-center justify-content-md-start">
            <video autoPlay loop muted playsInline className="footer-logo-video">
              <source src={footerVideo} type="video/mp4" />
            </video>
          </Col>

          {/* Middle column: title + social */}
          <Col md={4} className="mb-4 mb-md-0 text-center">
            <h4 className="footer-title">Coffee Shop</h4>
            <p className="footer-text">Freshly brewed happiness served every day.</p>
            <div className="social-icons d-flex justify-content-center gap-3 mt-2">
              <a href="#" className="social-link"><Facebook size={20} /></a>
              <a href="#" className="social-link"><Instagram size={20} /></a>
              <a href="#" className="social-link"><Youtube size={20} /></a>
            </div>
          </Col>

          {/* Right column: contact form + map */}
          <Col md={4}>
            <h5 className="footer-contact-title mb-3">Contact</h5>
            <Form className="footer-contact-form">
              <Form.Group className="mb-2" controlId="formName">
                <Form.Control type="text" placeholder="Your Name" size="sm" />
              </Form.Group>
              <Form.Group className="mb-2" controlId="formEmail">
                <Form.Control type="email" placeholder="Your Email" size="sm" />
              </Form.Group>
              <Form.Group className="mb-2" controlId="formMessage">
                <Form.Control as="textarea" rows={2} placeholder="Message" size="sm" />
              </Form.Group>
              <Button variant="warning" size="sm" type="submit">Send</Button>
            </Form>

            {/* Location Map */}
            <div className="footer-map mt-3">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.123456789!2d79.858!3d6.927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2590b12345678%3A0x123456789abcdef!2sCoffee%20Shop!5e0!3m2!1sen!2slk!4v1699999999999!5m2!1sen!2slk"
                width="100%"
                height="150"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Coffee Shop Location"
              ></iframe>
            </div>
          </Col>
        </Row>

        {/* Copyright */}
        <Row className="mt-4">
          <Col className="text-center">
            <p className="footer-copy">&copy; {new Date().getFullYear()} Coffee Shop. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
