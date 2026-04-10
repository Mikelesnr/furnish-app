// resources/js/Layouts/GuestLayout.tsx
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    const { auth } = usePage().props as any;
    const [isNavOpen, setIsNavOpen] = useState(false);

    return (
        /* w-100 and overflow-x-hidden ensures no side-scrolling gaps */
        <div className="min-vh-100 d-flex flex-column w-100 overflow-x-hidden bg-white">
            {/* Template Navigation */}
            <nav className="navbar navbar-expand-lg navbar-custom sticky-top w-100 bg-white px-0 py-3 shadow-sm">
                {/* container-fluid px-md-5 stretches the nav but keeps breathing room */}
                <div className="container-fluid px-md-5">
                    <Link
                        className="navbar-brand text-uppercase fw-bold lh-sm"
                        href="/"
                    >
                        <span className="d-flex flex-column text-xs">
                            <span style={{ letterSpacing: '.12rem' }}>
                                Furnish
                            </span>
                            <span>Template</span>
                        </span>
                    </Link>

                    <button
                        className="navbar-toggler border-0"
                        type="button"
                        onClick={() => setIsNavOpen(!isNavOpen)}
                    >
                        <span className="navbar-toggler-icon text-dark"></span>
                    </button>

                    <div
                        className={`navbar-collapse collapse ${isNavOpen ? 'show' : ''}`}
                    >
                        <ul className="navbar-nav mb-lg-0 text-uppercase mx-auto mb-2">
                            <li className="nav-item">
                                <Link className="nav-link" href="/">
                                    Home
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/about">
                                    About Us
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/products">
                                    Shop
                                </Link>
                            </li>
                        </ul>

                        <div className="d-flex align-items-center gap-3">
                            <button className="btn position-relative border-0 p-0">
                                <i className="bi bi-bag fs-5"></i>
                                <span
                                    className="position-absolute start-100 translate-middle badge rounded-pill bg-dark top-0"
                                    style={{ fontSize: '0.6rem' }}
                                >
                                    0
                                </span>
                            </button>

                            <Link
                                href={route('login')}
                                className="text-dark text-decoration-none text-uppercase fw-bold ms-3 text-xs"
                            >
                                Login
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content: Ensure it spans full width and centers children */}
            <main className="flex-grow-1 w-100 d-flex flex-column">
                {children}
            </main>

            {/* Template Footer */}
            <footer className="bg-dark footer w-100 mt-auto pb-4 pt-9 text-white">
                <div className="container-fluid px-md-5">
                    <div className="row g-5">
                        <div className="col-lg-4">
                            <h5 className="text-uppercase fw-bold mb-4 text-white">
                                Furnish
                            </h5>
                            <p className="text-muted text-xs">
                                A showcase of minimalist furniture design.
                            </p>
                        </div>
                        <div className="col-lg-4 offset-lg-4 text-lg-end">
                            <h6 className="text-uppercase mb-4 text-white">
                                Quick Links
                            </h6>
                            <ul className="list-unstyled text-xs">
                                <li>
                                    <Link
                                        href="/products"
                                        className="ft-links text-decoration-none text-muted"
                                    >
                                        View Catalog
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-top border-secondary mt-8 pt-4 text-center">
                        <p className="text-muted text-xs">
                            &copy; 2026 Furnish.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
