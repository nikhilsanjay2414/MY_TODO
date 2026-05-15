import React, { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import Spinner from "../components/Spinner";
import { toast } from "react-toastify";
import api from "../api/axios";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const Email = searchParams.get("email");
  const navigate = useNavigate();

  const [email, setemail] = useState(Email);
  const [text, setText] = useState("Verify Email");
  const [loading, setLoading] = useState(false);
  const [otp, setotp] = useState("");
  useEffect( () => {
  const checkIfAlreadyVerified = async () => {
    try {
      await api.post("/api/auth/verifyemail", {
        email,
        verificationNumber: 0,
      });
    } catch (err) {
      if (err.response?.data?.message === "user already verified") {
        navigate("/login");
      }
    }
  };

  checkIfAlreadyVerified();
  }, []);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);
      setText("Verifying...");

      console.log(email, parseInt(otp));
      await api.post("/api/auth/verifyemail", {
        email: email,
        verificationNumber: parseInt(otp),
      });
      setLoading(false);
      Navigate("/login");
      toast.success("signup successful");
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message);
      setLoading(false);
      setText("Verify Email");
      setotp("");
    }
  };
  return (
    <div className="container">
      <div className="box form flex flex-vert">
        <h2>Verify Email</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="email"
            type="email"
            onChange={(e) => setemail(e.target.value)}
            value={email}
            placeholder="Email"
          />

          <input
            type="text"
            name="otp"
            value={otp}
            placeholder="enter verification number.."
            onChange={(e) => setotp(e.target.value)}
          />
          <button type="submit">
            {loading ?<Spinner />:text}
   
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyEmail;
