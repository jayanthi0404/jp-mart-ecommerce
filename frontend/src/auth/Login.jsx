
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo-green.png";
import { FaUser } from "react-icons/fa";
import { useFormik } from "formik";
import * as Yup from "yup";
import "../index.css";
import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState(false);

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },

    validationSchema: Yup.object({
      username: Yup.string().required("username is required"),

      password: Yup.string()
        .required("password is required")
        .min(6, "Minimum 6 characters"),
    }),

    onSubmit: async (values) => {
      try {
        const data = await loginUser(values);

        // Clear previous login information
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("loggedInUser");

        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");
        sessionStorage.removeItem("loggedInUser");

        // Select storage based on Remember Me
        const storage = rememberMe
          ? localStorage
          : sessionStorage;

        // Store JWT tokens
        storage.setItem("accessToken", data.access);
        storage.setItem("refreshToken", data.refresh);

        storage.setItem(
          "loggedInUser",
          JSON.stringify({ username: values.username })
        );

        navigate("/home", { replace: true });

      } catch (error) {
        console.error("Login error:", error.response?.data);
        alert("Invalid username or password");
      }
    },
  });

  return (
    <div className="auth-container">
      <div className="auth-logo">
        <img src={logo} alt="logo" />
      </div>

      <form onSubmit={formik.handleSubmit}>
        <div className="auth-box">

          <div className="auth-heading">
            <FaUser size={40} />
            <h1>Login</h1>
          </div>

          <div className="auth-inputgroup">

            <div className="auth-inputbox">
              <input
                type="text"
                name="username"
                placeholder="username"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.username}
              />

              {formik.touched.username &&
                formik.errors.username && (
                  <p className="auth-error">
                    {formik.errors.username}
                  </p>
                )}
            </div>

            <div className="auth-inputbox">
              <input
                type="password"
                name="password"
                placeholder="password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
              />

              {formik.touched.password &&
                formik.errors.password && (
                  <p className="auth-error">
                    {formik.errors.password}
                  </p>
                )}
            </div>

          </div>

          {/* Remember Me */}
          <div className="remember-me">
            <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(e.target.checked)
                }
              />
              Remember Me
            </label>
          </div>

          <div className="auth-btn">
            <button
              type="button"
              onClick={formik.handleReset}
            >
              Reset
            </button>

            <button type="submit">
              Login
            </button>
          </div>

          <div className="auth-footer">
            <p>
              Don't have an account?{" "}
              <Link to="/signup" className="link">
                Signup
              </Link>
            </p>
          </div>

        </div>
      </form>
    </div>
  );
}

export default Login;
