import React, { useState } from "react";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    event: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Event Registration</h2>

      {success ? (
        <div className="alert alert-success text-center">
          Registration Successful!
          <p>Thank you for registering.</p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto p-4 shadow rounded"
          style={{ maxWidth: "500px" }}
        >
          <input
            type="text"
            name="name"
            className="form-control mb-3"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            className="form-control mb-3"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            required
          />

          <select
            name="event"
            className="form-select mb-3"
            value={formData.event}
            onChange={handleChange}
            required
          >
            <option value="">Select Event</option>
            <option value="Coding">Coding Competition</option>
            <option value="Dance">Dance Competition</option>
            <option value="Singing">Singing Competition</option>
          </select>

          <button className="btn btn-primary w-100">Register Now</button>
        </form>
      )}
    </div>
  );
}

export default Register;
