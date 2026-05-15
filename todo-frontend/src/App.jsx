import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import "./App.css";
import Header from "./components/Header";
import { ToastContainer } from "react-toastify";
import VerifyEmail from "./pages/VerifyEmail";
import { useState } from "react";
import { AppProvider } from "./context/AppContext";
function App() {
  return (
    <Router>
      <AppProvider>
        <Header />
        <div className="container">
          <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verifyemail" element={<VerifyEmail />} />
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
          </Routes>
        </div>
        <ToastContainer position="bottom-right" />
      </AppProvider>
    </Router>
  );
}

//TODO: login and signup page ,userpage
export default App;
