import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
import Spinner from "../components/Spinner";

function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    gender: "",
    DOB: "",
  });
  const [text, setText] = useState("Sign Up");
  const [loading,setLoading]=useState(false)

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        setLoading(true)
        setText("Signing you up...");
        await api.post("/api/auth/signup", form);

        toast.info("verification number sent to your email");
        setLoading(false)
        setText("Sign Up");

        navigate(`/verifyemail?email=${form.email}`)

    
    } catch (err) {
      const errors = err.response?.data?.errors;

      if (Array.isArray(errors)) {
        errors.forEach((msg) => toast.error(msg));
      } else {
        const fallbackMsg =
          err.response?.data?.message || "Something went wrong";
        toast.error(fallbackMsg);
        
      }
      setText("Sign Up");
      setLoading(false)
    }
  };

  return (
    <div className="container">
      <div className="box form flex flex-vert">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="username"
            onChange={handleChange}
            value={form.username}
            placeholder="Username"
          />
          <input
            name="password"
            type="password"
            onChange={handleChange}
            value={form.password}
            placeholder="Password"
          />
          <input
            name="email"
            type="email"
            onChange={handleChange}
            value={form.email}
            placeholder="Email"
          />
          <input
            name="DOB"
            type="date"
            style={{ color: "#4A4949" }}
            onChange={handleChange}
            value={form.DOB}
            placeholder="date"
          />
          <div className="select-gender">
            <label>
              <input
                type="radio"
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                name="gender"
                value="Male"
              />
              Male
            </label>
            <label>
              <input
                type="radio"
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                name="gender"
                value="Female"
              />
              Female
            </label>
          </div>
      
          <button type="submit"> {loading ? <Spinner />:text}</button>
        </form>
        <Link to="/login" >already have an account?</Link>
      </div>
    </div>
  );
}

export default Signup;
