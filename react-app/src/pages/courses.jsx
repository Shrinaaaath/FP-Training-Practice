import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";

const categories = [
    "Web Development",
    "Data Science",
    "UI/UX Design",
    "Artificial Intelligence",
    "Digital Marketing",
    "Business & Management",
];

const catalogCourses = [
    {
        key: "web",
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700",
        alt: "Web development workspace",
        category: "DEVELOPMENT",
        title: "Complete Web Development",
        text: "Learn HTML, CSS, JavaScript and modern web development to build responsive websites.",
        instructor: "Instructor: Madhan Raj",
        duration: "12 Weeks · Beginner",
    },
    {
        key: "data",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700",
        alt: "Data science analytics dashboard",
        category: "DATA & ANALYTICS",
        title: "Python for Data Science",
        text: "Explore Python, data analysis and machine learning to discover meaningful insights.",
        instructor: "Instructor: Pradeep",
        duration: "10 Weeks · Intermediate",
    },
    {
        key: "design",
        img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700",
        alt: "UI UX design workspace",
        category: "DESIGN",
        title: "UI/UX Design Fundamentals",
        text: "Learn user interface design, wireframing and user experience principles.",
        instructor: "Instructor: Jeydev",
        duration: "8 Weeks · Beginner",
    },
    {
        key: "ai",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=700",
        alt: "Artificial intelligence technology",
        category: "TECHNOLOGY",
        title: "Artificial Intelligence Basics",
        text: "Understand artificial intelligence, machine learning and real-world applications.",
        instructor: "Instructor: Ram",
        duration: "10 Weeks · Beginner",
    },
    {
        key: "marketing",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700",
        alt: "Digital marketing analytics dashboard",
        category: "MARKETING",
        title: "Digital Marketing Essentials",
        text: "Learn SEO, social media marketing, content strategy and digital advertising.",
        instructor: "Instructor: Rishi",
        duration: "8 Weeks · Beginner",
    },
    {
        key: "business",
        img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700",
        alt: "Business management and planning",
        category: "BUSINESS",
        title: "Business & Management",
        text: "Develop leadership, strategic planning, project management and business skills.",
        instructor: "Instructor: Rahul",
        duration: "10 Weeks · Beginner",
    },
];

function Courses() {
    usePage({
        title: "Explore Courses - NEXORA",
        bodyClass: "courses-page",
        viewport: true,
    });

    return (
        <>
            {/* Header */}
            <Header />

            <main>

                {/* Hero Section */}
                <section className="catalog-hero">
                    <div className="catalog-hero-content">
                        <span className="catalog-tag">EXPLORE YOUR POTENTIAL</span>

                        <h2>Explore Courses</h2>

                        <p>
                            Discover new skills, learn from industry experts
                            and find the right course to shape your future.
                        </p>

                        <form className="course-search">
                            <input
                                type="search"
                                placeholder="Search for courses..."
                                aria-label="Search for courses"
                            />
                            <button type="submit">Search Courses</button>
                        </form>

                        <div className="catalog-highlights">
                            <span>✓ Expert Instructors</span>
                            <span>✓ Practical Learning</span>
                            <span>✓ Career-focused Skills</span>
                        </div>
                    </div>
                </section>


                {/* Course Categories */}
                <section className="categories-section">

                    <div className="catalog-heading">
                        <span className="section-tag">FIND YOUR INTEREST</span>
                        <h2>Course Categories</h2>
                        <p>Choose a learning path that matches your interests.</p>
                    </div>

                    <ul className="category-list">
                        {categories.map((category) => (
                            <li key={category}>{category}</li>
                        ))}
                    </ul>

                </section>


                {/* Available Courses */}
                <section className="available-courses">

                    <div className="catalog-heading">
                        <span className="section-tag">START LEARNING TODAY</span>
                        <h2>Available Courses</h2>
                        <p>
                            Explore our carefully designed courses
                            and take the next step in your learning journey.
                        </p>
                    </div>

                    <div className="catalog-grid">
                        {catalogCourses.map((course) => (
                            <article className="catalog-card" key={course.key}>
                                <img src={course.img} alt={course.alt} />

                                <div className="catalog-card-content">
                                    <span className="course-category">{course.category}</span>
                                    <h3>{course.title}</h3>

                                    <p>{course.text}</p>

                                    <div className="course-meta">
                                        <span>{course.instructor}</span>
                                        <span>{course.duration}</span>
                                    </div>

                                    <Link to={"/course-details.html?course=" + course.key}>View Course</Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>


                {/* Call to Action */}
                <section className="catalog-cta">
                    <h2>Ready to Start Learning?</h2>

                    <p>
                        Take the first step towards your goals.
                        Explore courses and start building your future with NEXORA.
                    </p>

                    <Link to="/login.html" className="catalog-cta-btn">
                        Get Started
                    </Link>
                </section>

            </main>

            {/* Footer */}
            <Footer />
        </>
    );
}

export default Courses;
