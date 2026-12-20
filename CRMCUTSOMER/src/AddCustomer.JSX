import { useState } from "react";
import customers from "./Data/customers";
function ADDCUSTOMER({ customers }) {
  const [data, setData] = useState({
    Customer_name: "",
    Company: "",
    Email: "",
    phone: "",
    Total_Purchase: "",
    Status: ""
  });
  const Handlechange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })

  }
  const HandleSubmit = (e) => {
    e.preventDefault();
  }
  return (
    <>
      <div>
        <form onSubmit={HandleSubmit}>
          <div className="row g-3">

            {/* Customer Name */}
            <div className="col-md-6">
              <label className="form-label">Customer Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter customer name"
                name="Customer_name"
                value={data.Customer_name}
                onChange={Handlechange}
              />
            </div>

            {/* Company */}
            <div className="col-md-6">
              <label className="form-label">Company</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter company name"
                name="Company"
                value={data.Company}
                onChange={Handlechange}
              />
            </div>

            {/* Email */}
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                name="Email"
                value={data.Email}
                onChange={Handlechange}
              />
            </div>

            {/* Phone */}
            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                className="form-control"
                placeholder="Enter phone number"
                name="phone"
                value={data.phone}
                onChange={Handlechange}
              />
            </div>

            {/* Total Purchase */}
            <div className="col-md-6">
              <label className="form-label">Total Purchase (₹)</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter purchase amount"
                name="Total_Purchase"
                value={data.Total_Purchase}
                onChange={Handlechange}
              />
            </div>

            {/* Status */}
            <div className="col-md-6">
              <label className="form-label">Customer Status</label>
              <select
                className="form-select"
                name="Status"
                value={data.Status}
                onChange={Handlechange}
              >
                <option value="">Select Status</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Qualified">Qualified</option>
                <option value="Converted">Converted</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="col-12 d-flex justify-content-end gap-2 mt-4">
              <button type="reset" className="btn btn-light border">
                Cancel
              </button>

              <button type="submit" className="btn btn-primary px-4">
                <i className="bi bi-plus-lg me-2"></i>
                Save Customer
              </button>
            </div>

          </div>
        </form>
      </div>
    </>
  )
}

export default ADDCUSTOMER;
