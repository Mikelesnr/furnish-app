import GuestLayout from '@/Layouts/GuestLayout';
import { Head } from '@inertiajs/react';

const Contact = () => {
    return (
        <GuestLayout>
            <Head title="Contact Us" />

            <main>
                <section className="bg-light border-bottom py-5">
                    <div className="container py-4 text-center">
                        <h1 className="display-5 fw-bold text-uppercase">
                            Contact Us
                        </h1>
                    </div>
                </section>

                <section className="py-9">
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-lg-4">
                                <h4 className="fw-bold text-uppercase mb-4">
                                    Showroom
                                </h4>
                                <p className="text-muted">
                                    123 Design Avenue, Harare
                                </p>
                            </div>
                            <div className="col-lg-8">
                                <form>
                                    <div className="mb-3">
                                        <label className="form-label fw-bold text-xs">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control rounded-0"
                                        />
                                    </div>
                                    <button className="btn btn-primary w-100">
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </GuestLayout>
    );
};

export default Contact;
