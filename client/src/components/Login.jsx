
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');



async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');

    try {
        const response = await axios.post(
            'http://localhost:5000/api/users/login',
            { username, password }
        );
        console.log("Login user data:", response.data.user);

        setMessage('');

        alert(response.data.message);
        localStorage.setItem(
    'user',
    JSON.stringify(response.data.user)
);

navigate('/dashboard');

    } catch (error) {
        setMessage(
            error.response?.data?.message ||
            'Unable to sign in. Please try again.'
        );
    }
}



  return (
    <div className="page">
      <div className="form-card login-card">

        <div className="heading">
          <h1>Welcome Back!</h1>
          <p>Login to your account</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {message && (
    <p className="error-message">
        {message}
    </p>
)}

          <button type="submit" className="submit-btn">
            Login
          </button>

        </form>

        <p className="bottom-text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
