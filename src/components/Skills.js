import React from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';

function Skills() {
  const skills = [
    { name: 'HTML & CSS', level: 80 },
    { name: 'JAVASCRIPT', level: 50 },
    { name: 'REACT JS', level: 30 },
    { name: 'UI DESIGN', level: 75 },
  ];

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-5" style={{ color: '#e65f05' }}>Technical Skills</h2>
      <Row>
        {skills.map((skill, index) => (
          <Col md={6} key={index} className="mb-4">
            <p className="info-label mb-2">{skill.name}</p>
            <ProgressBar 
              now={skill.level} 
              style={{ height: '12px', borderRadius: '0' }} 
              variant="warning" /* Closest Bootstrap color to Orange */
            />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Skills;