
import customers from "./Data/customers";
import { useState } from "react";

function CRMDASHBORAD() {
  const [search, setsearch] = useState("");
  const [low, setLow] = useState(true);

  const filteredcustomer = customers
    .filter((customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      low
        ? a.totalPurchase - b.totalPurchase
        : b.totalPurchase - a.totalPurchase
    );
  const totalRevenue = customers.reduce((total, customer) => {
    return total + customer.totalPurchase;
  }, 0);
  const Converted_Customers = customers.filter((customer) => (
    customer.status === "Converted"
  )).length;
  const average_purchase = (customers) => {
    return totalRevenue / customers.length
  }
  const conversion_rate = (customers) => {
    return Converted_Customers / customers.length * 100
  }
  const Qualified_Customers = customers.filter((customer) => (
    customer.status === "Qualified"
  )).length;
  const Contacted_Customers = customers.filter((customer) => (
    customer.status === "Contacted"
  )).length;
  const New_Customers = customers.filter((customer) => (
    customer.status === "New"
  )).length;
  return (
    <div className="bg-light min-vh-100">

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg bg-white border-bottom px-4 py-3">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold text-primary fs-4" href="#">
            <i className="bi bi-grid-1x2-fill me-2"></i>
            ClientFlow
          </a>

          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-light rounded-circle">
              <i className="bi bi-bell"></i>
            </button>
            <div className="rounded-circle bg-primary text-white fw-bold d-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}>
              A
            </div>
          </div>
        </div>
      </nav>
      {/* PREMIUM ANALYTICS SECTION */}

      <div className="row g-4 mb-4">

        {/* Total Customers */}
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-secondary fw-medium">Total Customers</span>
                <div className="bg-primary-subtle text-primary rounded-3 p-3">
                  <i className="bi bi-people fs-4"></i>
                </div>
              </div>
              <h2 className="fw-bold mt-4 mb-1">{customers.length}</h2>
              <small className="text-secondary">Registered customers</small>
            </div>
          </div>
        </div>

        {/* Revenue */}
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-secondary fw-medium">Total Revenue</span>
                <div className="bg-success-subtle text-success rounded-3 p-3">
                  <i className="bi bi-currency-rupee fs-4"></i>
                </div>
              </div>
              <h2 className="fw-bold mt-4 mb-1">
                ₹{totalRevenue.toLocaleString("en-IN")}
              </h2>
              <small className="text-secondary">Total customer purchases</small>
            </div>
          </div>
        </div>

        {/* Converted */}
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-secondary fw-medium">Converted</span>
                <div className="bg-success-subtle text-success rounded-3 p-3">
                  <i className="bi bi-person-check fs-4"></i>
                </div>
              </div>
              <h2 className="fw-bold mt-4 mb-1">{Converted_Customers}</h2>
              <small className="text-secondary">Successful conversions</small>
            </div>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-secondary fw-medium">Conversion Rate</span>
                <div className="bg-info-subtle text-info rounded-3 p-3">
                  <i className="bi bi-graph-up-arrow fs-4"></i>
                </div>
              </div>
              <h2 className="fw-bold mt-4 mb-1">
                {conversion_rate(customers).toFixed(1)}%
              </h2>
              <small className="text-secondary">Customer conversion</small>
            </div>
          </div>
        </div>

      </div>

      {/* SECOND ANALYTICS ROW */}

      <div className="row g-4 mb-4">

        {/* Purchase Overview */}
        <div className="col-xl-5">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-1">Purchase Overview</h5>
              <p className="text-secondary small mb-4">
                Customer purchase performance
              </p>

              <div className="bg-light rounded-4 p-4 mb-3">
                <small className="text-secondary">Average Purchase</small>
                <h2 className="fw-bold text-dark mt-2 mb-0">
                  ₹{average_purchase(customers).toLocaleString("en-IN")}
                </h2>
              </div>

              <div className="d-flex justify-content-between py-3 border-bottom">
                <span className="text-secondary">Total Revenue</span>
                <strong>₹{totalRevenue.toLocaleString("en-IN")}</strong>
              </div>

              <div className="d-flex justify-content-between py-3">
                <span className="text-secondary">Total Customers</span>
                <strong>{customers.length}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Status */}
        <div className="col-xl-7">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-1">Customer Status</h5>
              <p className="text-secondary small mb-4">
                Overview of your customer pipeline
              </p>

              <div className="row g-3">

                <div className="col-6">
                  <div className="bg-success-subtle rounded-4 p-3">
                    <div className="text-success mb-2">
                      <i className="bi bi-check-circle fs-4"></i>
                    </div>
                    <h3 className="fw-bold text-success">{Converted_Customers}</h3>
                    <small className="text-success fw-semibold">Converted</small>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-primary-subtle rounded-4 p-3">
                    <div className="text-primary mb-2">
                      <i className="bi bi-star fs-4"></i>
                    </div>
                    <h3 className="fw-bold text-primary">{Qualified_Customers}</h3>
                    <small className="text-primary fw-semibold">Qualified</small>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-warning-subtle rounded-4 p-3">
                    <div className="text-warning mb-2">
                      <i className="bi bi-telephone fs-4"></i>
                    </div>
                    <h3 className="fw-bold text-warning">{Contacted_Customers}</h3>
                    <small className="text-warning-emphasis fw-semibold">Contacted</small>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-secondary-subtle rounded-4 p-3">
                    <div className="text-secondary mb-2">
                      <i className="bi bi-person-plus fs-4"></i>
                    </div>
                    <h3 className="fw-bold text-secondary">{New_Customers}</h3>
                    <small className="text-secondary fw-semibold">New</small>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
      <div className="container-fluid">
        <div className="row">

          {/* Sidebar */}
          <aside className="col-lg-2 bg-white border-end min-vh-100 p-3 d-none d-lg-block">
            <p className="text-secondary small fw-bold mt-3 mb-3">
              WORKSPACE
            </p>

            <ul className="nav flex-column gap-2">
              <li className="nav-item">
                <a href="#" className="nav-link active bg-primary text-white rounded-3">
                  <i className="bi bi-speedometer2 me-2"></i>
                  Dashboard
                </a>
              </li>

              <li className="nav-item">
                <a href="#" className="nav-link text-secondary">
                  <i className="bi bi-people me-2"></i>
                  Customers
                </a>
              </li>

              <li className="nav-item">
                <a href="#" className="nav-link text-secondary">
                  <i className="bi bi-graph-up me-2"></i>
                  Analytics
                </a>
              </li>

              <li className="nav-item">
                <a href="#" className="nav-link text-secondary">
                  <i className="bi bi-gear me-2"></i>
                  Settings
                </a>
              </li>
            </ul>
          </aside>

          {/* Main Content */}
          <main className="col-lg-10 p-4 p-lg-5">

            {/* Page Header */}
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
              <div>
                <h3 className="fw-bold text-dark mb-1">
                  Customer Management
                </h3>
                <p className="text-secondary mb-0">
                  Manage your customer relationships in one place.
                </p>
              </div>

              <button className="btn btn-primary px-4 py-2 rounded-3">
                <i className="bi bi-plus-lg me-2"></i>
                Add Customer
              </button>
            </div>

            {/* Welcome Banner */}
            <div className="card border-0 rounded-4 shadow-sm mb-4 text-white"
              style={{
                background: "linear-gradient(120deg, #1d4ed8, #6366f1)"
              }}>
              <div className="card-body p-4">
                <h4 className="fw-bold">Customer Directory</h4>
                <p className="mb-0 opacity-75">
                  View and organize your customer information efficiently.
                </p>
              </div>
            </div>
            <p></p>
            {/* Customer Table Card */}
            <div className="card border-0 shadow-sm rounded-4">

              {/* Table Header */}
              <div className="card-header bg-white border-0 p-4">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                  <div>
                    <h5 className="fw-bold mb-1">All Customers</h5>
                    <small className="text-secondary">
                      Customer records and purchase information
                    </small>
                  </div>

                  <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
                    Customer List
                  </span>
                </div>
              </div>

              {/* Search and Sort */}
              <div className="card-body border-top border-bottom p-4">
                <div className="row g-3">

                  <div className="col-md-7">
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <i className="bi bi-search text-secondary"></i>
                      </span>
                      <input
                        type="search"
                        className="form-control bg-light border-start-0"
                        placeholder="Search customer by name..."
                        value={search}
                        onChange={(e) => setsearch(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="col-md-5">
                    <select
                      value={low}
                      onChange={(e) => setLow(e.target.value === "true")}
                      className="form-select bg-light"
                    >
                      <option value="true">Purchase: Lowest to Highest</option>
                      <option value="false">Purchase: Highest to Lowest</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* Customer Table */}
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">

                  <thead className="table-light">
                    <tr>
                      <th className="ps-4 py-3 text-secondary small">ID</th>
                      <th className="py-3 text-secondary small">CUSTOMER</th>
                      <th className="py-3 text-secondary small">PHONE</th>
                      <th className="py-3 text-secondary small">EMAIL</th>
                      <th className="py-3 text-secondary small">STATUS</th>
                      <th className="py-3 text-secondary small text-end pe-4">
                        PURCHASE
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredcustomer.map((customer) => (
                      <tr key={customer.id}>

                        <td className="ps-4 text-secondary">
                          #{customer.id}
                        </td>

                        <td>
                          <div className="fw-semibold text-dark">
                            {customer.name}
                          </div>
                          <small className="text-secondary">
                            Customer
                          </small>
                        </td>

                        <td className="text-secondary">
                          {customer.phone}
                        </td>

                        <td className="text-secondary">
                          {customer.email}
                        </td>

                        <td>
                          <span className={`badge rounded-pill px-3 py-2 ${customer.status === "Converted"
                            ? "bg-success-subtle text-success"
                            : customer.status === "Qualified"
                              ? "bg-primary-subtle text-primary"
                              : customer.status === "Contacted"
                                ? "bg-warning-subtle text-warning-emphasis"
                                : "bg-secondary-subtle text-secondary"
                            }`}>
                            {customer.status}
                          </span>
                        </td>

                        <td className="text-end pe-4 fw-semibold">
                          ₹{customer.totalPurchase.toLocaleString("en-IN")}
                        </td>

                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

              {/* Footer */}
              <div className="card-footer bg-white border-0 p-4">
                <small className="text-secondary">
                  Total Customers: {customers.length}
                </small>
              </div>

            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default CRMDASHBORAD;
