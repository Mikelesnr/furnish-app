<main className="py-10">
    <div className="container">
        <h1 className="text-uppercase fw-bold mb-8">Your Cart</h1>
        <div className="row">
            <div className="col-lg-8">
                <table className="table align-middle">
                    <thead className="bg-light">
                        <tr>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <div className="d-flex align-items-center">
                                    <img
                                        src="https://via.placeholder.com/80"
                                        className="me-3"
                                        alt="product"
                                    ></img>
                                    <span className="fw-bold">
                                        Modern Chair
                                    </span>
                                </div>
                            </td>
                            <td>$120.00</td>
                            <td>
                                <input
                                    type="number"
                                    className="form-control w-25"
                                    value="1"
                                />
                            </td>
                            <td className="fw-bold">$120.00</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="col-lg-4">
                <div className="card bg-light border-0 p-4 shadow-sm">
                    <h5 className="mb-4">Order Summary</h5>
                    <div className="d-flex justify-content-between mb-2">
                        <span>Subtotal</span>
                        <span>$120.00</span>
                    </div>
                    <hr></hr>
                    <div className="d-flex justify-content-between fw-bold mb-4">
                        <span>Total</span>
                        <span>$120.00</span>
                    </div>
                    <button className="btn btn-primary w-100">
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    </div>
</main>;
