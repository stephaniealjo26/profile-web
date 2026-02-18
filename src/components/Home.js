import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-section" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center' }}>
      <Container>
        <Row className="align-items-center">
          {/* Text Side */}
          <Col lg={6} className="text-center text-lg-start">
            <h1 className="section-title mb-0">Welcome</h1>
            <h2 className="display-4 fw-bold mb-4">To My <span className="orange-text">Profile</span></h2>
            <p className="lead text-muted mb-5" style={{ maxWidth: '500px' }}>
              I am a web developer with a passion for creating intuitive 
              and dynamic user experiences. Explore my work and skills below.
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <Button as={Link} to="/about" variant="dark" className="px-4 py-2 rounded-pill fw-bold">
                About Me
              </Button>
              <Button as={Link} to="/contact" variant="outline-dark" className="px-4 py-2 rounded-pill fw-bold">
                Contact
              </Button>
            </div>
          </Col>

          {/* Image Side with Orange Circle */}
          <Col lg={6} className="mt-5 mt-lg-0 text-center">
             <div className="image-container">
                <div className="orange-circle"></div>
                <img 
                  src="/image.png" 
                  alt="Profile" 
                  className="profile-img shadow-lg"
                />
             </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;