import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function NavigationBar() {
  return (
    <Navbar 
      expand="lg" fixed="top" style={{ backgroundColor: "transparent" }} className="shadow-none border-0" variant="dark">
      <Container fluid>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-white">
          <img
            alt="Logo"
            src={logo}
            height="80"
            className="d-inline-block align-top me-2"
          />
          <span style={{ lineHeight: "60px" }}></span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="ms-auto">
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '22px' }}>
            <span style={{ display: 'block', height: '3px', width: '30px', backgroundColor: 'black' }}></span>
            <span style={{ display: 'block', height: '3px', width: '30px', backgroundColor: 'black' }}></span>
            <span style={{ display: 'block', height: '3px', width: '30px', backgroundColor: 'black' }}></span>
          </div>
        </Navbar.Toggle>

        <Navbar.Collapse id="basic-navbar-nav" style = {{fontFamily: "Helvetica, sans-serif", fontWeight: "bold"}}>
          <Nav className="ms-auto text-end fw-bold">
            <Nav.Link as={Link} to="/" className="text-black fw-bold px-3">Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className="text-black fw-bold px-3">About</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="text-black fw-bold px-3">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
