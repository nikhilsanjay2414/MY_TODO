import React, { useState } from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import ChecklistIcon from "@mui/icons-material/Checklist";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { createTheme } from "@mui/material/styles";
import { Link, useNavigate } from "react-router-dom";
import FaceIcon from "@mui/icons-material/Face";
import { useApp } from "../context/AppContext";
const Header = () => {
  const navigate = useNavigate();
  const [style, setStyle] = useState(false);
  const { auth } = useApp();
  const handleLogout = () => {
    localStorage.removeItem("token");
    setStyle(false);
    navigate("/login");
  };
  return (
    <>
      <nav>
        <div className="logo">
          <Link to="/" style={{ alignItems: "center", display: "flex" }}>
            <TaskAltIcon sx={{ color: "#59f15e" }} />

            <h2>ToDo</h2>
          </Link>
        </div>
        <div
          className="profile"
          onClick={() => setStyle(!style)}
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            marginRight: "2px",
          }}
        >
          <p style={{ marginRight: "5px" }}>{auth.user?.username}</p>
          <AccountCircleIcon />
        </div>
        <ul className="dropdown" style={{animation:style?'profileExpand 0.2s forwards':'profileclose 0.3s forwards'}}>
          <li
            style={{ cursor: "pointer", marginBottom: "10px" }}
            onClick={() => handleLogout()}
          >
            <LogoutIcon /> Logout
          </li>
          <li>
            <FaceIcon /> User profile
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Header;
