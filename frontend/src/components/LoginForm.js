import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUsername = localStorage.getItem('username');
    const savedToken = localStorage.getItem('jwtToken');
    if (savedUsername && savedToken) {
      setLoggedInUser(savedUsername);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setMessage('Please enter both username and password.');
      return;
    }

    try {
      const response = await fetch('http://localhost:7171/BG/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const contentType = response.headers.get('Content-Type');
      const data = contentType?.includes('application/json')
        ? await response.json()
        : { message: await response.text() };

      if (!response.ok) {
        throw new Error(data.message || `Login failed (${response.status})`);
      }

      localStorage.setItem('jwtToken', data.token);
      localStorage.setItem('username', username);
      setLoggedInUser(username);
      setMessage(data.message || 'Login successful!');
      navigate('/search'); 
    } catch (err) {
      setMessage(err.message || 'Login failed. Please try again.');
    }
  };

  const handleRegisterRedirect = () => {
    navigate('/register');
  };

  return (
    <div className="login-container">
      {loggedInUser ? (
        <div>
          <h2>You're already logged in!</h2>
          <p><strong>{loggedInUser}</strong>, welcome back.</p>
        </div>
      ) : (
        <form onSubmit={handleLogin}>
          <h2>Login</h2>

          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={() => setUsername((prev) => prev.trim())}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div style={{ marginTop: '10px' }}>
            <button type="submit">Login</button>
            <button type="button" onClick={handleRegisterRedirect} style={{ marginLeft: '10px' }}>
              Register
            </button>
          </div>
        </form>
      )}

      {message && (
        <p
          style={{
            color: message.toLowerCase().includes('welcome') || message.toLowerCase().includes('success') ? 'green' : 'red',
            marginTop: '15px',
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default LoginForm;
