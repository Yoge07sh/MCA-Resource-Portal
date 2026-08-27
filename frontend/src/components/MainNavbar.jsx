import { NavLink, Link } from "react-router-dom";
import "./MainNavbar.css";

function MainNavbar() {
    return (
        <header className="site-navbar">

            <div className="navbar-container">

                {/* Logo / Brand */}
                <Link to="/" className="navbar-brand">

                    <div className="brand-logo">
                        🎓
                    </div>

                    <div className="brand-text">
                        <span className="brand-title">MCA</span>
                        <span className="brand-subtitle">
                            Resource Portal
                        </span>
                    </div>

                </Link>


                {/* Navigation */}
                <nav className="navbar-navigation">

                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `navbar-link ${isActive ? "active" : ""}`
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/subjects"
                        className={({ isActive }) =>
                            `navbar-link ${isActive ? "active" : ""}`
                        }
                    >
                        Subjects
                    </NavLink>

                    <NavLink
                        to="/resources"
                        className={({ isActive }) =>
                            `navbar-link ${isActive ? "active" : ""}`
                        }
                    >
                        Resources
                    </NavLink>

                    <NavLink
                        to="/login"
                        className={({ isActive }) =>
                            `navbar-login ${isActive ? "active" : ""}`
                        }
                    >
                        AdminLogin
                    </NavLink>

                </nav>

            </div>

        </header>
    );
}

export default MainNavbar;