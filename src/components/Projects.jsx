// src/components/Projects.jsx
import Section from "./Section";
import { projects } from "../data/projects";
import { Row, Col, Card, Button } from "react-bootstrap";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <Row>
        {projects.map((p) => (
          <Col md={4} className="mb-4" key={p.title}>
            <Card>
              <Card.Img variant="top" src={p.img} />
              <Card.Body>
                <Card.Title>{p.title}</Card.Title>
                <Card.Text>{p.desc}</Card.Text>
                <Button variant="primary" href={p.url}>
                  View Project
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Section>
  );
}