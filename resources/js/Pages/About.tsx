import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link } from '@inertiajs/react';

const About = () => {
    return (
        <GuestLayout>
            <Head title="About Us" />

            <main>
                {/* Header Section */}
                <section className="bg-light border-bottom py-5">
                    <div className="container py-4 text-center">
                        <h1 className="display-5 fw-bold text-uppercase mb-2">
                            About Us
                        </h1>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb justify-content-center text-uppercase text-xs">
                                <li className="breadcrumb-item">
                                    <Link
                                        href="/"
                                        className="text-decoration-none text-muted"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li className="breadcrumb-item active">
                                    About Us
                                </li>
                            </ol>
                        </nav>
                    </div>
                </section>

                {/* Content Section */}
                <section className="py-9">
                    <div className="container">
                        <div className="row align-items-center g-5">
                            <div className="col-lg-6">
                                <img
                                    src="/images/about-img.jpg"
                                    className="img-fluid shadow-sm"
                                    alt="About Furnish"
                                />
                            </div>
                            <div className="col-lg-6">
                                <h6 className="text-secondary text-uppercase fw-bold mb-3">
                                    Our Journey
                                </h6>
                                <h2 className="display-6 fw-bold mb-4">
                                    Crafting Comfort
                                </h2>
                                <p className="text-gray-700">
                                    We provide high-quality, sustainable
                                    furniture that turns a house into a home.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </GuestLayout>
    );
};

export default About;
