// src/components/About.jsx
import Section from "./Section";
import { Row, Col, Image } from "react-bootstrap";

export default function About() {
  return (
    <Section id="about" title="About">
      <Row className="align-items-center">
        <Col md={4} className="text-center mb-3">
          <Image
            src="https://via.placeholder.com/200"
            roundedCircle
            fluid
          />
        </Col>
        <Col md={8}>
          <h3>Jedoo</h3>
          <p className="text-muted">Frontend Developer & Creative Technologist</p>
          <p>
            I build clean, responsive web experiences with React and Bootstrap,
            focusing on usability, performance, and design detail.
          </p>
        </Col>
      </Row>
    </Section>
  );
}