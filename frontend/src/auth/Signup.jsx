import { useNavigate, Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import logo from "../assets/logo-green.png";
import "../index.css";
import { registerUser } from "../services/authService";
function Signup() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      confirmpassword: "",
    },

    validationSchema: Yup.object({
      username: Yup.string().required("username is required"),

      email: Yup.string().required("email is required"),

      password: Yup.string()
        .required("password is required")
        .min(6, "minimum 6 characters"),

      confirmpassword: Yup.string()
        .required("confirm password is required")
        .oneOf([Yup.ref("password")], "password must match"),
    }),

    onSubmit: async (values) => {
      try {
        const { confirmpassword, ...userData } = values;

        await registerUser(userData);

        alert("Signup successful!");
        navigate("/");
      } catch (error) {
        const errorData = error.response?.data;

        if (errorData?.username) {
          alert("Username: " + errorData.username[0]);
        } else if (errorData?.email) {
          alert("Email: " + errorData.email[0]);
        } else if (errorData?.password) {
          alert("Password: " + errorData.password[0]);
        } else {
          alert("Signup failed. Please try again.");
        }

        console.error("Signup error:", errorData || error);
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
          <div>
            <h1 className="auth-heading">Signup</h1>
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
                {formik.touched.username && formik.errors.username && (
                  <p className="auth-error">{formik.errors.username}</p>
                )}
              </div>
            </div>
            <div className="auth-inputbox">
              {/* <label htmlFor="">Email</label> */}
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="email"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                />
                {formik.touched.email && formik.errors.email && (
                  <p className="auth-error">{formik.errors.email}</p>
                )}
              </div>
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
            <div className="auth-inputbox">
              {/* <label htmlFor="">Confirm password</label> */}
              <div>
                <input
                  type="password"
                  name="confirmpassword"
                  placeholder="confirm password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.confirmpassword}
                />
                {formik.touched.confirmpassword &&
                  formik.errors.confirmpassword && (
                    <p className="auth-error">
                      {formik.errors.confirmpassword}
                    </p>
                  )}
              </div>
            </div>
          </div>
          <div className="auth-btn">
            <button type="button" onClick={formik.handleReset}>
              Reset
            </button>
            <button type="submit">Signup</button>
          </div>
          <div className="auth-footer">
            <p>
              Already have an account?{" "}
              <Link to="/" className="link">
                Login
              </Link>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
export default Signup;
