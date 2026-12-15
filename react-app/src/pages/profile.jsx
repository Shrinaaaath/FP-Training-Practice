import { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";
import Mascot from "../components/Mascot.jsx";
import { api } from "../js/api.js";
import { isValidEmail } from "../js/login.js";
import { useAuth } from "../context/AuthContext.jsx";

// Red error text under a field (same look as the login page)
function ErrorMsg({ message }) {
    if (!message) {
        return null;
    }
    return (
        <p className="error-msg" style={{ color: "red", fontSize: "0.9em" }}>
            {message}
        </p>
    );
}

// "Sameer Vignesh" -> "SV", "Sameer" -> "S"
function getInitials(name) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");
}

function Profile() {
    usePage({
        title: "My Profile - NEXORA",
        bodyClass: "profile-page",
        viewport: true,
    });

    // The logged-in user (this page is only reachable when logged in)
    const { user, setUser } = useAuth();

    // Form values start from the saved profile
    const [name, setName] = useState(user.name || "");
    const [email, setEmail] = useState(user.email || "");
    const [phone, setPhone] = useState(user.phone || "");
    const [location, setLocation] = useState(user.location || "");
    const [goal, setGoal] = useState(user.goal || "");
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState("Your profile information is displayed here.");

    async function handleSave(e) {
        e.preventDefault();

        var newErrors = {};

        if (name.trim() === "") {
            newErrors.name = "Full name is required.";
        }

        if (email.trim() === "") {
            newErrors.email = "Email is required.";
        } else if (!isValidEmail(email.trim())) {
            newErrors.email = "Enter a valid email address.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setMessage("Please fix the highlighted fields.");
            return;
        }

        try {
            const data = await api("/profile", {
                method: "PUT",
                body: {
                    name: name.trim(),
                    email: email.trim(),
                    phone: phone.trim(),
                    location: location.trim(),
                    goal: goal.trim(),
                },
            });

            // Show the saved details everywhere (left card, header tooltip...)
            setUser(data.user);
            setErrors({});
            setMessage("Profile saved successfully.");
        } catch (err) {
            setErrors(err.errors || {});
            setMessage(err.message);
        }
    }

    return (
        <>
            {/* Header */}
            <Header />


            <main>

                {/* Profile Hero */}
                <section className="dashboard-header profile-hero">
                    <span className="profile-hero-tag">YOUR PERSONAL SPACE</span>

                    <h2>My Profile</h2>

                    <p>
                        Manage your personal information, explore your learning interests
                        and customize your NEXORA experience.
                    </p>
                
                    <Mascot variant="profile" />
                </section>


                {/* Profile Dashboard */}
                <section className="profile-content-section">

                    <div className="profile-layout">

                        {/* Left: Profile Overview */}
                        <aside className="profile-card">

                            <div className="profile-card-main">

                            <div className="avatar" aria-hidden="true">
                                {getInitials(user.name)}
                            </div>

                            <h3>{user.name}</h3>

                            <span className="profile-role">Student Learner</span>

                            <p className="profile-email">
                                {user.email}
                            </p>

                            </div>


                            <div className="profile-divider"></div>

                            <div className="profile-card-details">

                            <div className="profile-intro">
                                <h4>About Me</h4>

                                <p>
                                    {user.about || "Tell us a little about yourself and what you want to learn."}
                                </p>
                            </div>


                            {/* Account Information */}
                            <div className="profile-info">

                                <div className="profile-info-item">
                                    <span>Account Type</span>
                                    <strong>Student</strong>
                                </div>

                                <div className="profile-info-item">
                                    <span>Location</span>
                                    <strong>{user.location || user.country}</strong>
                                </div>

                            </div>


                            {/* Learning Interests */}
                            <div className="profile-interests">

                                <h4>Learning Interests</h4>

                                <div className="interest-tags">
                                    {user.interests && user.interests.map((interest) => (
                                        <span key={interest}>{interest}</span>
                                    ))}
                                </div>

                            </div>

                            </div>


                            {/* Learning Goal */}
                            <div className="profile-goal-card">

                                <span>MY LEARNING GOAL</span>

                                <h4>{user.goal || "Set your learning goal"}</h4>

                                <p>
                                    Building strong technical skills
                                    and developing real-world projects.
                                </p>

                            </div>

                        </aside>


                        {/* Right: Personal Details */}
                        <div className="profile-form">

                            <div className="profile-form-heading">
                                <span className="section-tag">ACCOUNT SETTINGS</span>

                                <h3>Personal Details</h3>

                                <p>
                                    Update your information to keep your
                                    profile accurate and up to date.
                                </p>
                            </div>


                            <form noValidate onSubmit={handleSave}>

                                <label>
                                    Full Name
                                    <input
                                        type="text"
                                        name="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                    <ErrorMsg message={errors.name} />
                                </label>


                                <label>
                                    Email Address
                                    <input
                                        type="email"
                                        name="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    <ErrorMsg message={errors.email} />
                                </label>


                                <label>
                                    Phone Number
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                    />
                                    <ErrorMsg message={errors.phone} />
                                </label>


                                <label>
                                    Location
                                    <input
                                        type="text"
                                        name="location"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                    />
                                    <ErrorMsg message={errors.location} />
                                </label>


                                <label className="full-width">
                                    Learning Goal
                                    <input
                                        type="text"
                                        name="goal"
                                        value={goal}
                                        onChange={(e) => setGoal(e.target.value)}
                                    />
                                    <ErrorMsg message={errors.goal} />
                                </label>


                                <div className="profile-form-actions">
                                    <button type="submit">Save Changes</button>
                                    <span>{message}</span>
                                </div>

                            </form>

                        </div>

                    </div>

                </section>

            </main>


            <Footer />
        </>
    );
}

export default Profile;
