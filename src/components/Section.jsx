// src/components/Section.jsx
import { Container } from "react-bootstrap";

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="py-5" style={{ scrollMarginTop: "80px" }}>
      <Container>
        <h2 className="mb-4">{title}</h2>
        {children}
      </Container>
    </section>
  );
}