
import React, { useState } from "react";
import { useFormik } from 'formik';
import otplogin from "../../assets/Images/otplogin.jpg"; 
import "./OtpLogin.css";
import otpvalidation from "../../validations/otpvalidation";
import signupvalidation from "../../validations/signupvalidation";

const OtpLogin = ({ setShowLogin }) => {
  const [isSignup, setIsSignup] = useState(false);

 
  const loginFormik = useFormik({
    initialValues: { mobile: "99868656" },
    validationSchema:otpvalidation,
    onSubmit: (values) => {
      const registered = false; 
      if (!registered) {
        setIsSignup(true);
      } else {
        alert(`OTP sent to: ${values.mobile}`);
      }
    },
  });

  
  const signupFormik = useFormik({
    initialValues: { name: "", email: "", password: "" },
    validationSchema:signupvalidation ,
    onSubmit: (values) => {
      alert(`Signed up: ${values.name} (${values.email})`);
      setIsSignup(false);
    },
  });

  return (
    <div className="otp-login-overlay">
      <div className="otp-login-container">
        <div className="otp-login-image">
          <img src={otplogin} alt="Login Dog" />
        </div>
        <div className="otp-login-form">
          <button className="close-btn" onClick={() => setShowLogin(false)}>✖</button>

          {!isSignup ? (
            <>
              <h4 className="text-center mb-4">LOG IN</h4>
              <form onSubmit={loginFormik.handleSubmit}>
                <label>Mobile Number</label>
                <input
                  type="text"
                  name="mobile"
                  placeholder="+91 Your valid mobile number"
                  value={loginFormik.values.mobile}
                  onChange={loginFormik.handleChange}
                  onBlur={loginFormik.handleBlur}
                  className={loginFormik.touched.mobile && loginFormik.errors.mobile ? "error" : ""}
                />
                {loginFormik.touched.mobile && loginFormik.errors.mobile && (
                  <div className="error-text">{loginFormik.errors.mobile}</div>
                )}

                <button type="submit" className="btn-orange w-100 mt-3">
                  Get OTP
                </button>
              </form>
              <p className="mt-3 text-center">
                Don't have an account?{" "}
                <span className="signup-link" onClick={() => setIsSignup(true)}>Sign Up</span>
              </p>
            </>
          ) : (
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
                  className={signupFormik.touched.name && signupFormik.errors.name ? "error" : ""}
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
                  className={signupFormik.touched.email && signupFormik.errors.email ? "error" : ""}
                />
                {signupFormik.touched.email && signupFormik.errors.email && (
                  <div className="error-text">{signupFormik.errors.email}</div>
                )}

                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Your password"
                  value={signupFormik.values.password}
                  onChange={signupFormik.handleChange}
                  onBlur={signupFormik.handleBlur}
                  className={signupFormik.touched.password && signupFormik.errors.password ? "error" : ""}
                />
                {signupFormik.touched.password && signupFormik.errors.password && (
                  <div className="error-text">{signupFormik.errors.password}</div>
                )}

                <button type="submit" className="btn-orange w-100 mt-3">
                  Sign Up
                </button>
              </form>
              <p className="mt-3 text-center">
                Already have an account?{" "}
                <span className="signup-link" onClick={() => setIsSignup(false)}>Back to Login</span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OtpLogin;
