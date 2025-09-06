// src/components/Navbar.jsx
import { Link } from "react-scroll";
import { Navbar, Nav, Container } from "react-bootstrap";

export default function MyNavbar() {
  return (
    <Navbar bg="light" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand href="#">Jedoo</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {["about", "skills", "projects", "contact"].map((section) => (
              <Link
                key={section}
                to={section}
                smooth
                offset={-70}
                duration={500}
                className="nav-link"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}