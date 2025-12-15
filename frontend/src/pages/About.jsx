import { Container, Row, Col, Card } from "react-bootstrap";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">

      {/* Fixed Background Layer */}
      <div className="background-layer"></div>

      {/* Content Layer */}
      <div className="content-layer">

     

        {/* Story Section */}
        <section className="story-section">
          <Container>
            <Row className="align-items-center">
              <Col md={6} className="story-img-col">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
                  alt="Coffee brewing"
                  className="story-img"
                />
              </Col>
              <Col md={6} className="story-text">
                <h2>Our Story</h2>
                <p>
                  Coffee Shop began as a small cafe with a dream: to craft the perfect cup for every coffee lover.
                  Every cup is brewed with care, using the finest beans from sustainable farms.
                </p>
                <p>
                  Our modern design, cozy ambiance, and creative menu make us a favorite place to relax, work, and socialize.
                </p>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Mission Section */}
        <section className="mission-section text-center">
          <Container>
            <h2 className="section-title">Our Mission & Values</h2>
            <Row className="mt-3">
              <Col md={4} className="mb-3">
                <Card className="dark-card animated-card">
                  <Card.Body>
                    <Card.Title>Quality</Card.Title>
                    <Card.Text>Premium beans, perfected roasts, exceptional taste.</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className="mb-3">
                <Card className="dark-card animated-card delay-1">
                  <Card.Body>
                    <Card.Title>Community</Card.Title>
                    <Card.Text>Spaces for people to connect, relax, and enjoy coffee.</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className="mb-3">
                <Card className="dark-card animated-card delay-2">
                  <Card.Body>
                    <Card.Title>Sustainability</Card.Title>
                    <Card.Text>Supporting local farmers and eco-friendly practices.</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </section>

        

      </div>

    </div>
  );
}
