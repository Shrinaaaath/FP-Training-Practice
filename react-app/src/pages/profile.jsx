import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";

function Profile() {
    usePage({
        title: "My Profile - NEXORA",
        bodyClass: "profile-page",
        viewport: true,
    });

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
                </section>


                {/* Profile Dashboard */}
                <section className="profile-content-section">

                    <div className="profile-layout">

                        {/* Left: Profile Overview */}
                        <aside className="profile-card">

                            <div className="avatar" aria-hidden="true">
                                SV
                            </div>

                            <h3>Sameer</h3>

                            <span className="profile-role">Student Learner</span>

                            <p className="profile-email">
                                sameer@example.com
                            </p>

                            <div className="profile-divider"></div>

                            <div className="profile-intro">
                                <h4>About Me</h4>

                                <p>
                                    Passionate about technology, programming
                                    and building modern digital experiences.
                                    Always interested in learning new skills
                                    and exploring innovative ideas.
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
                                    <strong>Tamil Nadu, India</strong>
                                </div>

                            </div>


                            {/* Learning Interests */}
                            <div className="profile-interests">

                                <h4>Learning Interests</h4>

                                <div className="interest-tags">
                                    <span>Web Development</span>
                                    <span>Programming</span>
                                    <span>Technology</span>
                                </div>

                            </div>


                            {/* Learning Goal */}
                            <div className="profile-goal-card">

                                <span>MY LEARNING GOAL</span>

                                <h4>Become a Full-Stack Developer</h4>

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


                            <form>

                                <label>
                                    Full Name
                                    <input
                                        type="text"
                                        name="name"
                                        defaultValue="Sameer"
                                    />
                                </label>


                                <label>
                                    Email Address
                                    <input
                                        type="email"
                                        name="email"
                                        defaultValue="sameer@example.com"
                                    />
                                </label>


                                <label>
                                    Phone Number
                                    <input
                                        type="tel"
                                        name="phone"
                                        defaultValue="+1 555 0123"
                                    />
                                </label>


                                <label>
                                    Location
                                    <input
                                        type="text"
                                        name="location"
                                        defaultValue="Tamil Nadu, India"
                                    />
                                </label>


                                <label className="full-width">
                                    Learning Goal
                                    <input
                                        type="text"
                                        name="goal"
                                        defaultValue="Become a full-stack developer"
                                    />
                                </label>


                                <div className="profile-form-actions">
                                    <button type="submit">Save Changes</button>
                                    <span>Your profile information is displayed here.</span>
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
