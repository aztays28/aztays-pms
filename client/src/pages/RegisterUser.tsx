import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterUser() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: ""
  });

  const handleChange = (e: any) => {

    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

  };

  const handleSubmit = () => {

    console.log(form);

    // API yaha lagegi

  };

  return (

    <div>

      <h1>Register User</h1>

      <div className="panel property-form">

        <div>
          <label>First Name</label>
          <input
            name="firstName"
            value={form.firstName}
            placeholder="First Name"
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Last Name</label>
          <input
            name="lastName"
            value={form.lastName}
            placeholder="Last Name"
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="Email"
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            placeholder="Password"
            onChange={handleChange}
          />
        </div>

        <div className="status-field">
          <label>Role</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="Host">Host</option>
          </select>
        </div>

        <div className="register-btn-wrap">
          <button className="register-btn" onClick={handleSubmit}>
            Register
          </button>
        </div>

      </div>

    </div>





  );

}