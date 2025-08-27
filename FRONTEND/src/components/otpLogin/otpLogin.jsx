import React, { useState, useContext } from "react";
import { useFormik } from "formik";
import otplogin from "../../assets/Images/otplogin.jpg";
import "./OtpLogin.css";
import otpvalidation from "../../validations/otpvalidation";
import signupvalidation from "../../validations/signupvalidation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AppContext } from "../../context/AppContext"; 

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

const OtpLogin = () => {
  const { setIsLoggedIn, setShowLogin } = useContext(AppContext); 
  const [step, setStep] = useState("enterMobile");
  const [phone, setPhone] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");

  
  const loginFormik = useFormik({
    initialValues: { mobile: "" },
    validationSchema: otpvalidation,
    onSubmit: async (values, { resetForm }) => {
      try {
        const mobile = values.mobile.replace(/\D/g, "").slice(-10);
        setPhone(mobile);

        const res = await fetch(`${API_BASE}/api/auth/send-otp`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mobile }),
        });
        const data = await res.json();

        if (data.exists) {
          toast.success("OTP sent to your number");
          setStep("otp");
          resetForm();
        } else {
          toast.info("Number not registered. Please sign up.");
          setStep("signup");
        }
      } catch (e) {
        toast.error(e.message);
      }
    },
  });

  
  const signupFormik = useFormik({
    initialValues: { name: "", email: "", mobile: "" },
    validationSchema: signupvalidation,
    onSubmit: async (values, { resetForm }) => {
      try {
        const mobile = values.mobile.replace(/\D/g, "").slice(-10);
        setPhone(mobile);

        const res = await fetch(`${API_BASE}/api/auth/signup`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, mobile }),
        });
        const data = await res.json();

        if (!res.ok) throw new Error(data.message || "Signup failed");

        toast.success("Account created successfully");

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", "signedup-" + Date.now());

        setIsLoggedIn(true);
        resetForm();

        setTimeout(() => setShowLogin(false), 1500);
      } catch (e) {
        toast.error(e.message);
      }
    },
  });

 
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      if (!enteredOtp.match(/^[0-9]{6}$/)) {
        toast.error("Enter a valid 6-digit OTP");
        return;
      }

      const res = await fetch(`${API_BASE}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: phone, otp: enteredOtp }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "OTP verification failed");

      toast.success("Logged in successfully");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setIsLoggedIn(true);
      setEnteredOtp("");

      setTimeout(() => setShowLogin(false), 1500);
    } catch (e) {
      toast.error(e.message);
    }
  };

  const handleResendOtp = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: phone }),
      });
      const data = await res.json();
      if (data.success) {
        toast.info("OTP resent");
      } else {
        toast.error(data.message || "Failed to resend OTP");
      }
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <div className="otp-login-overlay">
      <div className="otp-login-container">
        <div className="otp-login-image">
          <img src={otplogin} alt="Login Dog" />
        </div>

        <div className="otp-login-form">
          <button className="close-btn" onClick={() => setShowLogin(false)}>
            ✖
          </button>

          {step === "enterMobile" && (
            <>
              <h4 className="text-center mb-4">LOGIN</h4>
              <form onSubmit={loginFormik.handleSubmit}>
                <label>Mobile Number</label>
                <input
                  type="text"
                  name="mobile"
                  placeholder="+91 Your valid mobile number"
                  value={loginFormik.values.mobile}
                  onChange={loginFormik.handleChange}
                  onBlur={loginFormik.handleBlur}
                  className={
                    loginFormik.touched.mobile && loginFormik.errors.mobile
                      ? "error"
                      : ""
                  }
                />
                {loginFormik.touched.mobile && loginFormik.errors.mobile && (
                  <div className="error-text">{loginFormik.errors.mobile}</div>
                )}
                <button type="submit" className="btn-orange w-100 mt-3">
                  Generate OTP
                </button>
              </form>
            </>
          )}

          {step === "signup" && (
            <>
              <h4 className="text-center mb-4">SIGN UP</h4>
              <form onSubmit={signupFormik.handleSubmit}>
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={signupFormik.values.name}
                  onChange={signupFormik.handleChange}
                  onBlur={signupFormik.handleBlur}
                  className={
                    signupFormik.touched.name && signupFormik.errors.name
                      ? "error"
                      : ""
                  }
                />
                {signupFormik.touched.name && signupFormik.errors.name && (
                  <div className="error-text">{signupFormik.errors.name}</div>
                )}

                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={signupFormik.values.email}
                  onChange={signupFormik.handleChange}
                  onBlur={signupFormik.handleBlur}
                  className={
                    signupFormik.touched.email && signupFormik.errors.email
                      ? "error"
                      : ""
                  }
                />
                {signupFormik.touched.email && signupFormik.errors.email && (
                  <div className="error-text">{signupFormik.errors.email}</div>
                )}

                <label>Mobile Number</label>
                <input
                  type="text"
                  name="mobile"
                  placeholder="+91 Your valid mobile number"
                  value={signupFormik.values.mobile}
                  onChange={signupFormik.handleChange}
                  onBlur={signupFormik.handleBlur}
                  className={
                    signupFormik.touched.mobile && signupFormik.errors.mobile
                      ? "error"
                      : ""
                  }
                />
                {signupFormik.touched.mobile && signupFormik.errors.mobile && (
                  <div className="error-text">{signupFormik.errors.mobile}</div>
                )}

                <button type="submit" className="btn-orange w-100 mt-3">
                  Create Account
                </button>
              </form>
            </>
          )}

          {step === "otp" && (
            <>
              <h4 className="text-center mb-4">Enter OTP</h4>
              <p className="text-center">OTP sent to +91-{phone}</p>
              <form onSubmit={handleVerifyOtp}>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={enteredOtp}
                  onChange={(e) => setEnteredOtp(e.target.value)}
                  className="mt-3"
                />
                <button type="submit" className="btn-orange w-100 mt-3">
                  Verify OTP
                </button>
              </form>
              <button className="btn-blue w-100 mt-3" onClick={handleResendOtp}>
                Resend OTP
              </button>
            </>
          )}
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default OtpLogin;
