import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";

const highlights = [
    { icon: "✦", text: "Expert-Led Learning" },
    { icon: "◆", text: "Practical Projects" },
    { icon: "↗", text: "Learn at Your Own Pace" },
];

const features = [
    {
        icon: "🎓",
        title: "Expert Learning",
        text: "Learn concepts through structured lessons and easy-to-follow learning materials.",
    },
    {
        icon: "💻",
        title: "Practical Skills",
        text: "Build real-world skills through practical exercises and hands-on learning experiences.",
    },
    {
        icon: "📈",
        title: "Career Growth",
        text: "Expand your knowledge, improve your abilities and prepare yourself for future opportunities.",
    },
];

const popularCourses = [
    {
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500",
        alt: "Web Development",
        category: "DEVELOPMENT",
        title: "Web Development",
        text: "Learn HTML, CSS and JavaScript to build responsive and interactive websites from scratch.",
    },
    {
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500",
        alt: "Data Science",
        category: "DATA & ANALYTICS",
        title: "Data Science",
        text: "Explore Python, data analysis and visualization to discover meaningful insights from data.",
    },
    {
        img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500",
        alt: "UI UX Design",
        category: "DESIGN",
        title: "UI/UX Design",
        text: "Discover interface design, wireframing and user experience principles to create engaging digital products.",
    },
];

function Index() {
    usePage({
        title: "NEXORA - Learn Beyond Limits",
        bodyClass: "home-page",
        viewport: false,
    });

    return (
        <>
            <Header homeActive />

            <main>

                <section className="hero-section">

                    <div className="hero-content">

                        <span className="hero-tag">WELCOME TO NEXORA</span>

                        <h2>Learn Beyond Limits</h2>

                        <p>
                            Unlock your potential with industry-relevant courses,
                            interactive learning experiences, and practical skills
                            designed for your future.
                        </p>

                        <Link to="/courses.html" className="primary-btn">
                            Explore Courses →
                        </Link>

                        <div className="hero-highlights">
                            {highlights.map((item) => (
                                <div key={item.text}>
                                    <span>{item.icon}</span>
                                    <p>{item.text}</p>
                                </div>
                            ))}
                        </div>

                    </div>

                </section>


                <section className="features-section">

                    <div className="section-heading">
                        <span className="section-tag">WHY NEXORA?</span>

                        <h2>Learn. Grow. Achieve.</h2>

                        <p>
                            Everything you need to develop your knowledge,
                            strengthen your skills and move towards your goals.
                        </p>
                    </div>


                    <div className="features-container">
                        {features.map((feature) => (
                            <article className="feature-card" key={feature.title}>

                                <div className="feature-icon">{feature.icon}</div>

                                <h3>{feature.title}</h3>

                                <p>{feature.text}</p>

                            </article>
                        ))}
                    </div>

                </section>


                <section className="courses-section">

                    <div className="section-heading">

                        <span className="section-tag">EXPLORE AND LEARN</span>

                        <h2>Popular Courses</h2>

                        <p>
                            Discover new subjects and develop skills
                            that make a difference.
                        </p>

                    </div>


                    <div className="courses-container">
                        {popularCourses.map((course) => (
                            <article className="course-card" key={course.title}>

                                <img src={course.img} alt={course.alt} />

                                <div className="course-content">

                                    <span className="course-category">{course.category}</span>

                                    <h3>{course.title}</h3>

                                    <p>{course.text}</p>

                                    <Link to="/courses.html" className="course-link">
                                        Explore Course →
                                    </Link>

                                </div>

                            </article>
                        ))}
                    </div>

                </section>


                {/* Call To Action */}
                <section className="cta-section">

                    <div className="cta-content">

                        <span className="section-tag">YOUR JOURNEY STARTS HERE</span>

                        <h2>Ready to Begin Your Learning Journey?</h2>

                        <p>
                            Take the next step towards your goals.
                            Explore our courses and start learning something new today.
                        </p>

                        <Link to="/courses.html" className="cta-btn">
                            Explore All Courses →
                        </Link>

                    </div>

                </section>

            </main>

            <Footer />
        </>
    );
}

export default Index;
