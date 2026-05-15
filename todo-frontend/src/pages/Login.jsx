import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import Spinner from '../components/Spinner';
import api from '../api/axios'
import { toast } from 'react-toastify';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading,setLoading]=useState(false)
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      setLoading(true)
      const res = await api.post('/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      setLoading(false)
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      setLoading(false)
    }
  };

  return (
   <div className="container">
      <div className="box form flex flex-vert">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="email"
            type="email"
            onChange={handleChange}
            value={form.email}
            placeholder="Email"
          />

              <input
            name="password"
            type="password"
            onChange={handleChange}
            value={form.password}
            placeholder="Password"
          />

         
          <button type="submit">
            {loading ? <Spinner />:'Login'}
          
            
          </button>
        </form>
          <Link to='/signup'>No account? sign Up</Link>
      </div>
    </div>
  );
}

export default Login;
