import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../utils/api'; // API helper

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) navigate('/dashboard');
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await login(form); // call backend /auth/login
      localStorage.setItem('token', res.token);
      localStorage.setItem('email', res.user.email);
      localStorage.setItem('role', res.user.role);

      navigate('/dashboard'); // redirect to dashboard
    } catch (err) {
      // Show backend error or default message
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Login failed. Please try again.');
      }
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.heading}>Login</h2>
        {error && <p style={styles.error}>{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
};

export default Login;

// Simple inline CSS for beautiful login form
const styles = {
  container: {
    display: 'flex',
    justifyContent:'center',
    alignItems:'center',
    height:'100vh',
    backgroundColor:'#f0f2f5'
  },
  form: {
    backgroundColor:'#fff',
    padding:'40px',
    borderRadius:'10px',
    boxShadow:'0 4px 8px rgba(0,0,0,0.2)',
    width:'350px',
    textAlign:'center'
  },
  heading: {
    marginBottom:'20px',
    color:'#333'
  },
  input: {
    width:'100%',
    padding:'10px',
    margin:'10px 0',
    borderRadius:'5px',
    border:'1px solid #ccc',
    fontSize:'16px'
  },
  button: {
    width:'100%',
    padding:'10px',
    border:'none',
    borderRadius:'5px',
    backgroundColor:'#4CAF50',
    color:'#fff',
    fontSize:'16px',
    cursor:'pointer'
  },
  error: {
    color:'red',
    marginBottom:'10px'
  }
};
