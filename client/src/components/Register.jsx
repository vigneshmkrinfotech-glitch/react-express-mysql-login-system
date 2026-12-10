
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import axios from 'axios';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    username: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

async function handleSubmit(e) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
        setMessage('Passwords do not match!');
        return;
    }

    try {
        const response = await axios.post(
            'http://localhost:5000/api/users/register',
            {
                fullname: formData.fullname,
                email: formData.email,
                username: formData.username,
                phone: formData.phone,
                password: formData.password
            }
        );

        setMessage(response.data.message);

        setTimeout(() => {
            navigate('/login');
        }, 1000);

    } catch (error) {
        setMessage(
            error.response?.data?.message || 'Registration failed'
        );
    }
}

  

  return (
    <div className="page">
      <div className="form-card">

        <div className="heading">
          <h1>Create Account</h1>
          <p>Register to get started</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullname"
              placeholder="Enter your full name"
              value={formData.fullname}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              title="Enter a valid 10-digit phone number"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength="6"
              required
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {message && <p className="message">{message}</p>}

          <button type="submit" className="submit-btn">
            Create Account
          </button>

        </form>

        <p className="bottom-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
