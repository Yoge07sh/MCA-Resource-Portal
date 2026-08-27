import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";


function AdminRegister() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [formData, setFormData] = useState({
        userName: "",
        email: "",
        password: "",
        confirmPassword: "",
        verificationCode: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setError("");
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (
            !formData.userName ||
            !formData.email ||
            !formData.password ||
            !formData.confirmPassword ||
            !formData.verificationCode
        ) {
            setError("Please fill in all fields.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        axios({
            url: "http://localhost:3000/api/auth/register",
            method: "post",
            data: {
                userName: formData.userName,
                email: formData.email,
                password: formData.password,
                verificationCode: formData.verificationCode
            }
        })
            .then((response) => {

                console.log(response.data);

                navigate("/login");

            })
            .catch((err) => {


                setError(
                    err.response?.data?.message ||
                    "Registration failed. Please try again."
                );

            });

        console.log("Register Data:", formData);
    };

    return (

        <div className="login-page">

            {/* LEFT SIDE */}

            <section className="login-info">

                <div className="login-info-content">

                    <div className="login-logo">
                        🎓
                    </div>

                    <h1>
                        Create Your Account
                    </h1>

                    <p>
                        Register to access your MCA learning
                        resources, study materials, notes and
                        previous year papers.
                    </p>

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


            {/* RIGHT SIDE */}

            <section className="login-form-section">

                <div className="login-card">

                    {/* Card Header */}

                    <div className="login-card-header">

                        <div className="mobile-login-logo">
                            🎓
                        </div>

                        <h2>
                            Create Account
                        </h2>

                        <p>
                            Register to get started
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

                        {/* Name */}

                        <div className="form-group">

                            <label htmlFor="userName">
                                Full Name
                            </label>

                            <div className="input-wrapper">

                                <span className="input-icon">
                                    👤
                                </span>

                                <input
                                    type="text"
                                    id="userName"
                                    name="userName"
                                    placeholder="Enter your full name"
                                    value={formData.userName}
                                    onChange={handleChange}
                                    autoComplete="name"
                                />

                            </div>

                        </div>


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

                            <label htmlFor="password">
                                Password
                            </label>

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
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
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


                        {/* Confirm Password */}

                        <div className="form-group">

                            <label htmlFor="confirmPassword">
                                Confirm Password
                            </label>

                            <div className="input-wrapper">

                                <span className="input-icon">
                                    🔒
                                </span>

                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                    aria-label={
                                        showConfirmPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showConfirmPassword ? "🙈" : "👁️"}
                                </button>

                            </div>

                        </div>
                        <div className="form-group">

                            <label htmlFor="verificationCode">
                                Verification Code
                            </label>

                            <div className="input-wrapper">

                                <span className="input-icon">
                                    ✉️
                                </span>

                                <input
                                    type="text"
                                    id="verificationCode"
                                    name="verificationCode"
                                    placeholder="Enter your verificationCode"
                                    value={formData.verificationCode}
                                    onChange={handleChange}
                                    autoComplete="verificationCode"
                                />

                            </div>

                        </div>




                        {/* Register Button */}

                        <button
                            type="submit"
                            className="login-submit"
                        >
                            Create Account
                            <span>→</span>
                        </button>

                    </form>


                    {/* Divider */}

                    <div className="login-divider">
                        <span>OR</span>
                    </div>


                    {/* Login */}

                    <div className="register-section">

                        <p>
                            Already have an account?
                        </p>

                        <Link
                            to="/login"
                            className="register-link"
                        >
                            Login here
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

export default AdminRegister;