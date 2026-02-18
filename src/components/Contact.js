import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ minHeight: '90vh', padding: '100px 0' }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={1} className="d-none d-md-block">
             <h2 className="fw-bold text-dark opacity-25" style={{ transform: 'rotate(-90deg)', marginTop: '50px' }}>
                hello.
             </h2>
          </Col>
          
          <Col md={7} lg={6}>
            <div className="glass-card p-5 shadow-sm">
              <h2 className="display-6 fw-bold mb-2">Get in touch</h2>
              <p className="text-muted mb-5">Have a project in mind or just want to say hi? My inbox is always open.</p>

              {submitted && (
                <Alert variant="success" className="border-0 rounded-4 py-3">
                  ✨ Message sent successfully! I'll get back to you soon.
                </Alert>
              )}

              {!submitted && (
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4" controlId="formName">
                    <Form.Label className="small fw-bold text-uppercase opacity-50">Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Your name" 
                      className="border-0 bg-white bg-opacity-50 py-3 px-4 rounded-4"
                      required 
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="formEmail">
                    <Form.Label className="small fw-bold text-uppercase opacity-50">Email</Form.Label>
                    <Form.Control 
                      type="email" 
                      placeholder="email@example.com" 
                      className="border-0 bg-white bg-opacity-50 py-3 px-4 rounded-4"
                      required 
                    />
                  </Form.Group>

                  <Form.Group className="mb-5" controlId="formMessage">
                    <Form.Label className="small fw-bold text-uppercase opacity-50">Message</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      rows={4} 
                      placeholder="Tell me about your project..." 
                      className="border-0 bg-white bg-opacity-50 py-3 px-4 rounded-4"
                      required 
                    />
                  </Form.Group>

                  <div className="d-grid">
                    <Button variant="dark" type="submit" className="pill-btn py-3 fs-6">
                      Send Message
                    </Button>
                  </div>
                </Form>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contact;