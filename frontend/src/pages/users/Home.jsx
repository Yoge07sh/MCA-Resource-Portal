import { Link } from "react-router-dom";
import "../pagesCss/Home.css";

function Home() {
    return (
        <div className="home-page">

            {/* ================= HERO SECTION ================= */}

            <section className="hero-section">
                <div className="hero-content">

                    <div className="hero-badge">
                        🎓 MCA Student Resource Portal
                    </div>

                    <h1>
                        Your Complete
                        <span>MCA Learning Hub</span>
                    </h1>

                    <p>
                        Access MCA subjects, study notes, previous year papers,
                        practical resources and much more — all in one place.
                    </p>

                    <div className="hero-buttons">

                        <Link
                            to="/subjects"
                            className="primary-btn"
                        >
                            📚 Explore Subjects
                        </Link>

                        <Link
                            to="/resources"
                            className="secondary-btn"
                        >
                            📄 Browse Resources
                        </Link>

                        {/* 1st Year Syllabus */}

                        <a
                            href="/IstSyllabus.pdf"
                            className="secondary-btn syllabus-btn"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span className="syllabus-icon">
                                📑
                            </span>

                            <span className="syllabus-text">
                                <small>SYLLABUS</small>
                                1st Year
                            </span>
                        </a>

                        {/* 2nd Year Syllabus */}

                        <a
                            href="/syllabus.pdf"
                            className="secondary-btn syllabus-btn"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span className="syllabus-icon">
                                📑
                            </span>

                            <span className="syllabus-text">
                                <small>SYLLABUS</small>
                                2nd Year
                            </span>
                        </a>

                    </div>
                </div>
            </section>


            {/* ================= QUICK ACCESS ================= */}

            <section className="section-container">

                <div className="section-heading">
                    <span>QUICK ACCESS</span>

                    <h2>Everything You Need</h2>

                    <p>
                        Quickly find the resources you need for your MCA studies.
                    </p>
                </div>

                <div className="quick-grid">

                    <Link
                        to="/subjects"
                        className="quick-card"
                    >
                        <div className="card-icon blue">
                            📚
                        </div>

                        <h3>Subjects</h3>

                        <p>
                            Explore MCA subjects organized semester-wise.
                        </p>

                        <span>
                            Explore →
                        </span>
                    </Link>


                    <Link
                        to="/resources"
                        className="quick-card"
                    >
                        <div className="card-icon purple">
                            📄
                        </div>

                        <h3>Study Notes</h3>

                        <p>
                            Find notes and study material for your subjects.
                        </p>

                        <span>
                            View Notes →
                        </span>
                    </Link>


                    <Link
                        to="/resources"
                        className="quick-card"
                    >
                        <div className="card-icon green">
                            📝
                        </div>

                        <h3>Previous Papers</h3>

                        <p>
                            Practice with previous year question papers.
                        </p>

                        <span>
                            View Papers →
                        </span>
                    </Link>


                    <Link
                        to="/resources"
                        className="quick-card"
                    >
                        <div className="card-icon orange">
                            💻
                        </div>

                        <h3>Practical Resources</h3>

                        <p>
                            Programs, lab work and practical materials.
                        </p>

                        <span>
                            Explore →
                        </span>
                    </Link>

                </div>
            </section>


            {/* ================= SEMESTERS ================= */}

            <section className="semester-section">

                <div className="section-container">

                    <div className="section-heading">
                        <span>ACADEMICS</span>

                        <h2>Explore by Semester</h2>

                        <p>
                            Find subjects and resources according to your semester.
                        </p>
                    </div>

                    <div className="semester-grid">

                        <Link
                            to="/subjects?semester=1"
                            className="semester-card"
                        >
                            <div>01</div>

                            <h3>
                                Semester 1
                            </h3>

                            <p>
                                Foundation & Core Subjects
                            </p>

                            <span>
                                Explore →
                            </span>
                        </Link>


                        <Link
                            to="/subjects?semester=2"
                            className="semester-card"
                        >
                            <div>02</div>

                            <h3>
                                Semester 2
                            </h3>

                            <p>
                                Core MCA Subjects
                            </p>

                            <span>
                                Explore →
                            </span>
                        </Link>


                        <Link
                            to="/subjects?semester=3"
                            className="semester-card"
                        >
                            <div>03</div>

                            <h3>
                                Semester 3
                            </h3>

                            <p>
                                Advanced Subjects
                            </p>

                            <span>
                                Explore →
                            </span>
                        </Link>


                        <Link
                            to="/subjects?semester=4"
                            className="semester-card"
                        >
                            <div>04</div>

                            <h3>
                                Semester 4
                            </h3>

                            <p>
                                Advanced Learning
                            </p>

                            <span>
                                Explore →
                            </span>
                        </Link>

                    </div>
                </div>
            </section>


            {/* ================= WHY PORTAL ================= */}

            <section className="why-section">

                <div className="section-container">

                    <div className="section-heading">

                        <span>
                            WHY MCA RESOURCE PORTAL?
                        </span>

                        <h2>
                            Everything Organized for You
                        </h2>

                    </div>


                    <div className="features-grid">

                        <div className="feature-item">

                            <div className="feature-icon">
                                ⚡
                            </div>

                            <div>

                                <h3>
                                    Easy to Access
                                </h3>

                                <p>
                                    Find your required study material quickly
                                    without searching multiple websites.
                                </p>

                            </div>
                        </div>


                        <div className="feature-item">

                            <div className="feature-icon">
                                📂
                            </div>

                            <div>

                                <h3>
                                    Well Organized
                                </h3>

                                <p>
                                    Resources are organized by subjects,
                                    semesters and categories.
                                </p>

                            </div>
                        </div>


                        <div className="feature-item">

                            <div className="feature-icon">
                                🎯
                            </div>

                            <div>

                                <h3>
                                    Exam Focused
                                </h3>

                                <p>
                                    Get notes and previous papers to help
                                    you prepare effectively.
                                </p>

                            </div>
                        </div>


                        <div className="feature-item">

                            <div className="feature-icon">
                                🚀
                            </div>

                            <div>

                                <h3>
                                    Student Friendly
                                </h3>

                                <p>
                                    Simple interface designed specifically
                                    for MCA students.
                                </p>

                            </div>
                        </div>

                    </div>
                </div>
            </section>


            {/* ================= CTA ================= */}

            <section className="cta-section">

                <div className="cta-content">

                    <div className="cta-icon">
                        🎓
                    </div>

                    <h2>
                        Ready to Start Learning?
                    </h2>

                    <p>
                        Explore your subjects and discover useful resources
                        for your MCA journey.
                    </p>

                    <Link
                        to="/resources"
                        className="cta-btn"
                    >
                        Explore Resources →
                    </Link>

                </div>
            </section>


            {/* ================= FOOTER ================= */}

            <footer className="home-footer">

                <div className="footer-container">

                    <div className="footer-brand">

                        <h3>
                            🎓 MCA Resource Portal
                        </h3>

                        <p>
                            Your one-stop platform for MCA learning resources,
                            notes, papers and practical materials.
                        </p>

                    </div>


                    <div className="footer-links">

                        <h4>
                            Quick Links
                        </h4>

                        <Link to="/">
                            Home
                        </Link>

                        <Link to="/subjects">
                            Subjects
                        </Link>

                        <Link to="/resources">
                            Resources
                        </Link>

                        <Link to="/login">
                            Login
                        </Link>

                    </div>


                    <div className="footer-links">

                        <h4>
                            Resources
                        </h4>

                        <Link to="/resources">
                            Study Notes
                        </Link>

                        <Link to="/resources">
                            Previous Papers
                        </Link>

                        <Link to="/resources">
                            Practical
                        </Link>

                        <Link to="/resources">
                            Projects
                        </Link>

                    </div>

                </div>


                <div className="footer-bottom">

                    <p>
                        © 2026 MCA Resource Portal. All rights reserved.
                    </p>

                </div>

            </footer>

        </div>
    );
}

export default Home;