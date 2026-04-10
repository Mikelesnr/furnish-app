// resources/js/Pages/Welcome.tsx
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link } from '@inertiajs/react';
import { Swiper, SwiperSlide } from 'swiper/react';
// We only need Pagination, Autoplay, and EffectFade now
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';

// IMPORTANT: Ensure these are imported to stop the "stacking" issue
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const CATALOG_ITEMS = [
    {
        id: 1,
        name: 'Modern Nordic Chair',
        price: '120.00',
        image: '/images/product-img-1.jpg',
        category: 'Living Room',
    },
    {
        id: 2,
        name: 'Minimalist Lampshade',
        price: '450.00',
        image: '/images/product-img-2.jpg',
        category: 'Dining',
    },
    {
        id: 3,
        name: 'Fabric Accent Armchair',
        price: '890.00',
        image: '/images/product-img-3.jpg',
        category: 'Living Room',
    },
    {
        id: 4,
        name: 'Single Seater Sofa',
        price: '300.00',
        image: '/images/product-img-4.jpg',
        category: 'Office',
    },
];

export default function Welcome() {
    return (
        <GuestLayout>
            <Head title="Home - Furnish Furniture" />

            <section
                className="bg-light position-relative overflow-hidden"
                style={{ minHeight: '600px' }}
            >
                <div className="container">
                    <Swiper
                        modules={[Pagination, Autoplay, EffectFade]}
                        effect="fade"
                        fadeEffect={{ crossFade: true }} // This prevents the "overlay" stacking
                        speed={1000}
                        slidesPerView={1}
                        loop={true}
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        className="hero-swiper"
                    >
                        {/* Slide 1 */}
                        <SwiperSlide className="bg-light">
                            <div className="row align-items-center g-5 py-11">
                                <div className="col-lg-6 order-lg-1 order-2">
                                    <h6
                                        className="text-secondary text-uppercase fw-bold mb-3"
                                        style={{ letterSpacing: '.2rem' }}
                                    >
                                        New Arrival
                                    </h6>
                                    <h1 className="display-2 fw-bold text-uppercase mb-4">
                                        The Modern <br />
                                        <span
                                            className="text-muted"
                                            style={{
                                                WebkitTextStroke: '1px #211f1c',
                                                color: 'transparent',
                                                WebkitTextFillColor:
                                                    'transparent',
                                            }}
                                        >
                                            Collection
                                        </span>
                                    </h1>
                                    <p className="lead text-muted mb-5">
                                        Explore furniture that combines
                                        minimalist aesthetics with maximum
                                        comfort.
                                    </p>
                                    <Link
                                        href="/products"
                                        className="btn btn-dark btn-lg text-uppercase fw-bold rounded-0 px-5 py-3"
                                    >
                                        Shop Collection
                                    </Link>
                                </div>
                                <div className="col-lg-6 order-lg-2 order-1">
                                    <div className="ratio ratio-1x1 bg-gray-200 shadow-sm">
                                        <img
                                            src="/images/slider/slider-img-1.png"
                                            alt="Hero 1"
                                            className="object-fit-contain w-100 h-100"
                                        />
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        {/* Slide 2 */}
                        <SwiperSlide className="bg-light">
                            <div className="row align-items-center g-5 py-11">
                                <div className="col-lg-6 order-lg-1 order-2">
                                    <h6
                                        className="text-secondary text-uppercase fw-bold mb-3"
                                        style={{ letterSpacing: '.2rem' }}
                                    >
                                        Limited Edition
                                    </h6>
                                    <h1 className="display-2 fw-bold text-uppercase mb-4">
                                        Premium <br /> Comfort
                                    </h1>
                                    <p className="lead text-muted mb-5">
                                        Upgrade your living space with our
                                        handcrafted premium sofa selections.
                                    </p>
                                    <Link
                                        href="/products"
                                        className="btn btn-dark btn-lg text-uppercase fw-bold rounded-0 px-5 py-3"
                                    >
                                        View Details
                                    </Link>
                                </div>
                                <div className="col-lg-6 order-lg-2 order-1">
                                    <div className="ratio ratio-1x1 bg-gray-200 shadow-sm">
                                        <img
                                            src="/images/slider/slider-img-2.png"
                                            alt="Hero 2"
                                            className="object-fit-contain w-100 h-100"
                                        />
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>

            {/* Catalog Grid Section (Unchanged) */}
            <section className="bg-white py-10">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-end mb-7">
                        <h2 className="text-uppercase fw-bold mb-0">
                            Featured Products
                        </h2>
                    </div>
                    <div className="row g-4">
                        {CATALOG_ITEMS.map((product) => (
                            <div key={product.id} className="col-sm-6 col-lg-3">
                                <div className="card h-100 border-0 shadow-none">
                                    <div className="position-relative bg-light ratio ratio-1x1 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="object-fit-cover w-100 h-100"
                                        />
                                    </div>
                                    <div className="card-body px-0 pt-3">
                                        <p className="text-muted text-uppercase mb-1 text-xs">
                                            {product.category}
                                        </p>
                                        <h6 className="text-uppercase fw-bold mb-1">
                                            {product.name}
                                        </h6>
                                        <p className="text-secondary fw-bold mb-0">
                                            ${product.price}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </GuestLayout>
    );
}
