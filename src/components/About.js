import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function About() {
  return (
    <div className="py-5" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <h1 className="about-title mb-4">About Me</h1>
            
            <Row className="mb-5 justify-content-center">
              <Col md={5} className="mb-4 mb-md-0">
                <p className="info-label">EMAIL</p>
                <p className="info-value">yourname@website.com</p>
              </Col>
              <Col md={5}>
                <p className="info-label">PHONE</p>
                <p className="info-value">(+63) 987 654 321</p>
              </Col>
            </Row>

            <div className="mx-auto" style={{ maxWidth: '700px' }}>
              <p className="text-muted" style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
                I am a 3rd year IT student with a passion for creating intuitive 
                and dynamic user experiences. I enjoy coding, learning new 
                technologies, and exploring innovative solutions. I focus on 
                delivering high-quality code that is both scalable and maintainable.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default About;