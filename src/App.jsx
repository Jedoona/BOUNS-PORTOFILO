// src/App.jsx
import MyNavbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      {/* Navigation */}
      <MyNavbar />

      {/* Hero Section */}
      <header className="bg-light text-center py-5 mt-5">
        <div className="container">
          <h1 className="display-4 fw-bold">Hi, I’m Jedoo</h1>
          <p className="lead text-muted">
            Frontend Developer & Creative Technologist
          </p>
        </div>
      </header>

      {/* Main Sections */}
      <About />
      <Skills />
      <Projects />
      <Contact />

      {/* Footer */}
      <footer className="text-center py-4 bg-light mt-5">
        <small>© {new Date().getFullYear()} Jedoo. All rights reserved.</small>
      </footer>
    </>
  );
}