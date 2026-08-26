import {useState} from 'react';
import { Link, useNavigate } from "react-router-dom";
import "./pagesCss/Login.css";

function Login() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: false
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });

        setError("");
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            setError("Please enter your email and password.");
            return;
        }

        /*
         * Backend authentication can be added here later.
         *
         * Example:
         *
         * const response = await fetch("/api/login", {
         *     method: "POST",
         *     headers: {
         *         "Content-Type": "application/json"
         *     },
         *     body: JSON.stringify(formData)
         * });
         */

        console.log("Login Data:", formData);

        // Temporary navigation
        navigate("/");
    };


    return (
        <div className="login-page">

            {/* =====================================
                LEFT SIDE
            ===================================== */}

            <section className="login-info">

                <div className="login-info-content">

                    <div className="login-logo">
                        🎓
                    </div>

                    <h1>
                        Welcome Back
                    </h1>

                    <p>
                        Login to access your MCA learning
                        resources, study materials, notes and
                        previous year papers.
                    </p>


                    {/* Features */}

                    <div className="login-features">

                        <div className="login-feature">
                            <span>📚</span>

                            <div>
                                <strong>
                                    Study Resources
                                </strong>

                                <small>
                                    Access your MCA study material
                                </small>
                            </div>
                        </div>


                        <div className="login-feature">
                            <span>📝</span>

                            <div>
                                <strong>
                                    Previous Papers
                                </strong>

                                <small>
                                    Prepare with previous year papers
                                </small>
                            </div>
                        </div>


                        <div className="login-feature">
                            <span>💻</span>

                            <div>
                                <strong>
                                    Practical Resources
                                </strong>

                                <small>
                                    Get programs and practical material
                                </small>
                            </div>
                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================
                RIGHT SIDE
            ===================================== */}

            <section className="login-form-section">

                <div className="login-card">

                    {/* Card Header */}

                    <div className="login-card-header">

                        <div className="mobile-login-logo">
                            🎓
                        </div>

                        <h2>
                            Login
                        </h2>

                        <p>
                            Sign in to continue to your account
                        </p>

                    </div>


                    {/* Error */}

                    {error && (
                        <div className="login-error">
                            ⚠️ {error}
                        </div>
                    )}


                    {/* Form */}

                    <form onSubmit={handleSubmit}>

                        {/* Email */}

                        <div className="form-group">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <div className="input-wrapper">

                                <span className="input-icon">
                                    ✉️
                                </span>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                />

                            </div>

                        </div>


                        {/* Password */}

                        <div className="form-group">

                            <div className="password-label">

                                <label htmlFor="password">
                                    Password
                                </label>

                                <Link
                                    to="/forgot-password"
                                    className="forgot-link"
                                >
                                    Forgot password?
                                </Link>

                            </div>


                            <div className="input-wrapper">

                                <span className="input-icon">
                                    🔒
                                </span>

                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    id="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showPassword ? "🙈" : "👁️"}
                                </button>

                            </div>

                        </div>


                        {/* Remember me */}

                        <div className="remember-row">

                            <label className="remember-label">

                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={formData.remember}
                                    onChange={handleChange}
                                />

                                <span>
                                    Remember me
                                </span>

                            </label>

                        </div>


                        {/* Login Button */}

                        <button
                            type="submit"
                            className="login-submit"
                        >
                            Login
                            <span>→</span>
                        </button>

                    </form>


                    {/* Divider */}

                    <div className="login-divider">
                        <span>OR</span>
                    </div>


                    {/* Register */}

                    <div className="register-section">

                        <p>
                            Don't have an account?
                        </p>

                        <Link
                            to="/register"
                            className="register-link"
                        >
                            Create an account
                        </Link>

                    </div>


                    {/* Back */}

                    <Link
                        to="/"
                        className="back-home"
                    >
                        ← Back to Home
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Login;