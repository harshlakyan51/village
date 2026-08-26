import "./Login.css";
import { RiEyeLine, RiEyeOffLine } from "react-icons/ri";
import { login } from "../../services/auth";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  isAuthenticated,
  saveToken,
  saveRole,
  saveUser,
} from "../../utilis/storage";

function Login() {
  const [loginRole, setLoginRole] = useState("ADMIN");

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.identifier.trim()) {
      newErrors.identifier =
        loginRole === "ADMIN"
          ? "Email is required"
          : "Contact number is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleRoleChange = (role) => {
    setLoginRole(role);

    setFormData({
      identifier: "",
      password: "",
    });

    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      const response = await login(loginRole, formData);

      saveToken(response.token);
      saveRole(response.role);
      saveUser(response.user);

      console.log("Login Successful");
      console.log("LOGIN RESPONSE:", response);
      console.log("SAVED ROLE:", response.role);
      console.log("SAVED USER:", response.user);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card card">
        <div className="login-header">
          <h1>Village Management System</h1>
          <p>Sign in to continue</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-role">
            <label className="role-label">Login As</label>

            <div className="role-options">
              <label className="role-option">
                <input
                  type="radio"
                  name="loginRole"
                  value="ADMIN"
                  checked={loginRole === "ADMIN"}
                  onChange={() => handleRoleChange("ADMIN")}
                />
                <span>Admin</span>
              </label>

              <label className="role-option">
                <input
                  type="radio"
                  name="loginRole"
                  value="MEMBER"
                  checked={loginRole === "MEMBER"}
                  onChange={() => handleRoleChange("MEMBER")}
                />
                <span>Member</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>{loginRole === "ADMIN" ? "Email" : "Contact Number"}</label>

            <input
              type={loginRole === "ADMIN" ? "email" : "text"}
              name="identifier"
              className={`input ${errors.identifier ? "input-error" : ""}`}
              placeholder={
                loginRole === "ADMIN"
                  ? "Enter your email"
                  : "Enter your contact number"
              }
              value={formData.identifier}
              onChange={handleChange}
            />

            {errors.identifier && (
              <p className="error-text">{errors.identifier}</p>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className={`input ${errors.password ? "input-error" : ""}`}
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
              </button>
            </div>

            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="btn btn-primary login-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
