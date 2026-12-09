import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo-green.png";
import { FaUser } from "react-icons/fa";
import { useFormik } from "formik";
import * as Yup from "yup";
// import './auth.css'
import "../index.css";

function Login() {
  const navigate = useNavigate();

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

    onSubmit: (values) => {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(
        (user) =>
          user.username === values.username &&
          user.password === values.password,
      );
      if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        navigate("/home");
      } else {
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
              {/* <label htmlFor="">Username</label> */}
              <div>
                <input
                  type="text"
                  name="username"
                  placeholder="username"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.username}
                />
              </div>
              {formik.touched.username && formik.errors.username && (
                <p className="auth-error">{formik.errors.username}</p>
              )}
            </div>
            <div className="auth-inputbox">
              {/* <label htmlFor="">Password</label> */}
              <div>
                <input
                  type="password"
                  name="password"
                  placeholder="password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                />
              </div>
              {formik.touched.password && formik.errors.password && (
                <p className="auth-error">{formik.errors.password}</p>
              )}
            </div>
          </div>
          <div className="auth-btn">
            <button type="button" onClick={formik.handleReset}>
              Reset
            </button>
            <button type="submit">Login</button>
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
