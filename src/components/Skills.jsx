// src/components/Skills.jsx
import Section from "./Section";
import { skills } from "../data/skills";
import { Row, Col, Card } from "react-bootstrap";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <Row>
        {skills.map((skill) => (
          <Col key={skill} xs={6} md={4} lg={2} className="mb-3">
            <Card className="text-center">
              <Card.Body>{skill}</Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Section>
  );
}