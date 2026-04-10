// resources/js/Layouts/GuestLayout.tsx
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';

export default function Guest({ children }: PropsWithChildren) {
    return (
        /* Force full width and vertical stack */
        <div className="w-100 min-vh-100 d-flex flex-column bg-white">
            {/* --- TOP NAVBAR --- */}
            <Navbar
                bg="white"
                expand="lg"
                // 'navbar-light' and 'data-bs-theme' ensure dark text on white background
                className="navbar-light sticky-top w-100 border-bottom bg-white py-3 shadow-sm"
                data-bs-theme="light"
                style={{ zIndex: 1050 }}
            >
                <Container>
                    <Navbar.Brand
                        as={Link}
                        href="/"
                        className="d-flex flex-column text-uppercase fw-bold lh-sm text-dark"
                    >
                        <span
                            style={{
                                fontSize: '1.2rem',
                                letterSpacing: '.12rem',
                            }}
                        >
                            Furnish
                        </span>
                        <span style={{ fontSize: '0.7rem' }}>Template</span>
                    </Navbar.Brand>

                    {/* The Toggle Button - styling added to ensure it shows up */}
                    <Navbar.Toggle
                        aria-controls="main-nav"
                        className="border-0 shadow-none"
                    />

                    {/* Navbar Collapse - Added bg-white to ensure it covers content when expanded on mobile */}
                    <Navbar.Collapse
                        id="main-nav"
                        className="bg-white text-center"
                    >
                        <Nav
                            className="fw-bold text-uppercase mx-auto"
                            style={{ fontSize: '0.9rem' }}
                        >
                            <Nav.Link
                                as={Link}
                                href="/"
                                className="text-dark px-3"
                            >
                                Home
                            </Nav.Link>
                            <Nav.Link
                                as={Link}
                                href="/about"
                                className="text-dark px-3"
                            >
                                About us
                            </Nav.Link>
                            <Nav.Link
                                as={Link}
                                href="/products"
                                className="text-dark px-3"
                            >
                                Products
                            </Nav.Link>
                            <Nav.Link
                                as={Link}
                                href="/contact"
                                className="text-dark px-3"
                            >
                                Contact
                            </Nav.Link>
                        </Nav>
                        <div className="d-flex align-items-center justify-content-center fw-bold text-dark gap-3">
                            <i className="bi bi-telephone text-primary"></i>
                            <span>+901234576</span>
                        </div>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            {/* --- MAIN CONTENT --- */}
            <main className="flex-grow-1 w-100 m-0 p-0">
                <div className="container-fluid w-100 m-0 p-0">{children}</div>
            </main>

            {/* --- FOOTER --- */}
            <footer className="bg-dark w-100 pb-4 pt-8 text-white">
                <div className="container">
                    <div className="row gy-4">
                        <div className="col-lg-4 col-md-4 col-12">
                            <Link className="navbar-brand text-white" href="/">
                                <span className="d-flex flex-column text-uppercase fw-bold lh-sm">
                                    <span style={{ letterSpacing: '.12rem' }}>
                                        Furnish
                                    </span>
                                    <span>Template</span>
                                </span>
                            </Link>
                        </div>
                        <div className="col-lg-8 col-md-6 d-flex justify-content-md-end align-items-center">
                            <ul className="list-unstyled d-flex flex-column flex-md-row mb-0 gap-4">
                                <li>
                                    <Link
                                        href="/"
                                        className="text-white-50 text-decoration-none"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/products"
                                        className="text-white-50 text-decoration-none"
                                    >
                                        Products
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/about"
                                        className="text-white-50 text-decoration-none"
                                    >
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/contact"
                                        className="text-white-50 text-decoration-none"
                                    >
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <hr className="bg-secondary my-5" />
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <p className="text-white-50 mb-0">
                                &copy; 2026 Furnish. All rights reserved.
                            </p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <div className="d-flex justify-content-md-end mt-md-0 mt-3 gap-3">
                                <a
                                    href="#"
                                    className="btn btn-outline-light btn-sm rounded-circle"
                                >
                                    <i className="bi bi-facebook"></i>
                                </a>
                                <a
                                    href="#"
                                    className="btn btn-outline-light btn-sm rounded-circle"
                                >
                                    <i className="bi bi-instagram"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
