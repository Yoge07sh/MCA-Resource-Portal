import { Container, Nav, Navbar as BootstrapNavbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <BootstrapNavbar bg="dark" variant="dark" expand="lg">
            <Container>

                <BootstrapNavbar.Brand as={Link} to="/">
                    MCA Resource Portal
                </BootstrapNavbar.Brand>

                <BootstrapNavbar.Toggle aria-controls="main-navbar" />

                <BootstrapNavbar.Collapse id="main-navbar">
                    <Nav className="me-auto">

                        <Nav.Link as={Link} to="/">
                            Home
                        </Nav.Link>

                        <Nav.Link as={Link} to="/subjects">
                            Subjects
                        </Nav.Link>

                        <Nav.Link as={Link} to="/resources">
                            Resources
                        </Nav.Link>

                    </Nav>

                    <Nav>
                        <Nav.Link as={Link} to="/login">
                            Admin Login
                        </Nav.Link>
                    </Nav>

                </BootstrapNavbar.Collapse>

            </Container>
        </BootstrapNavbar>
    );
}

export default Navbar;