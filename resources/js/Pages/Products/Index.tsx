import GuestLayout from '@/Layouts/GuestLayout';
import { PaginatedCollection, Product } from '@/types';
import { Head, Link } from '@inertiajs/react';

interface Props {
    products: PaginatedCollection<Product>;
    filters: {
        category?: string;
    };
}

export default function Index({ products, filters }: Props) {
    return (
        <GuestLayout>
            <Head title="Our Collection - Furnish" />

            <section className="bg-white py-12">
                <div className="container">
                    {/* Header Section */}
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end border-bottom mb-10 pb-6">
                        <div className="mb-md-0 mb-4">
                            <h1 className="text-uppercase fw-bold ls-tight mb-1">
                                The Collection
                            </h1>
                            <p className="text-muted text-uppercase small ls-wide">
                                Home /{' '}
                                <span className="text-dark">All Products</span>
                            </p>
                        </div>
                        <div className="text-md-end">
                            <p className="text-muted small text-uppercase mb-0">
                                Showing{' '}
                                <span className="text-dark fw-bold">
                                    {products.total}
                                </span>{' '}
                                unique pieces
                            </p>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="row g-x-4 g-y-10">
                        {products.data.map((product) => (
                            <div
                                key={product.id}
                                className="col-sm-6 col-lg-4 col-xl-3"
                            >
                                <div className="card h-100 group cursor-pointer border-0">
                                    <Link
                                        href={route(
                                            'products.show',
                                            product.slug,
                                        )}
                                        className="text-decoration-none"
                                    >
                                        {/* Image Container with Hover Effect */}
                                        <div className="position-relative bg-light ratio ratio-1x1 mb-4 overflow-hidden">
                                            <img
                                                src={product.image_url}
                                                alt={product.name}
                                                className="object-fit-cover group-hover-scale transition-transform duration-500"
                                            />
                                            {product.stock === 0 && (
                                                <div className="position-absolute text-dark text-uppercase small fw-bold start-0 top-0 m-3 bg-white px-3 py-1 shadow-sm">
                                                    Sold Out
                                                </div>
                                            )}
                                            {product.sale_price &&
                                                product.stock > 0 && (
                                                    <div className="position-absolute bg-dark text-uppercase small fw-bold end-0 top-0 m-3 px-3 py-1 text-white">
                                                        Sale
                                                    </div>
                                                )}
                                        </div>

                                        {/* Product Info */}
                                        <div className="card-body p-0">
                                            <div className="d-flex justify-content-between align-items-start mb-1">
                                                <p className="text-muted text-uppercase ls-wide mb-0 text-xs">
                                                    {product.brand}
                                                </p>
                                                <p className="text-muted text-uppercase ls-wide mb-0 text-xs">
                                                    {product.category}
                                                </p>
                                            </div>
                                            <h6 className="text-uppercase fw-bold text-dark ls-tight mb-2">
                                                {product.name}
                                            </h6>

                                            <div className="d-flex align-items-center gap-2">
                                                {product.sale_price ? (
                                                    <>
                                                        <span className="text-danger fw-bold fs-5">
                                                            $
                                                            {product.sale_price}
                                                        </span>
                                                        <span className="text-muted text-decoration-line-through small">
                                                            $
                                                            {
                                                                product.purchase_price
                                                            }
                                                        </span>
                                                    </>
                                                ) : (
                                                    <span className="text-dark fw-bold fs-5">
                                                        $
                                                        {product.purchase_price}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination - Minimalist Styling */}
                    <div className="border-top d-flex justify-content-center mt-16 pt-8">
                        <nav className="d-flex gap-1">
                            {products.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    className={`btn btn-sm rounded-0 text-uppercase fw-bold px-3 py-2 transition-all ${
                                        link.active
                                            ? 'btn-dark'
                                            : 'btn-outline-secondary hover-bg-light border-0'
                                    } ${!link.url ? 'pointer-events-none opacity-25' : ''}`}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ))}
                        </nav>
                    </div>
                </div>
            </section>
        </GuestLayout>
    );
}
