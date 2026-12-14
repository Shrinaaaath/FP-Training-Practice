import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";
import Mascot from "../components/Mascot.jsx";
import { api } from "../js/api.js";

const categories = [
    "Web Development",
    "Data Science",
    "UI/UX Design",
    "Artificial Intelligence",
    "Digital Marketing",
    "Business & Management",
];

function Courses() {
    usePage({
        title: "Explore Courses - NEXORA",
        bodyClass: "courses-page",
        viewport: true,
    });

    // Courses and categories come from the backend (MongoDB)
    const [courseList, setCourseList] = useState([]);
    const [categoryList, setCategoryList] = useState(categories);
    const [searchText, setSearchText] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        api("/courses/categories")
            .then((data) => setCategoryList(data.categories))
            .catch(() => {});
    }, []);

    useEffect(() => {
        setStatus("loading");
        api("/courses?search=" + encodeURIComponent(searchTerm))
            .then((data) => {
                setCourseList(data.courses);
                setStatus("done");
            })
            .catch(() => setStatus("error"));
    }, [searchTerm]);

    function handleSearch(e) {
        e.preventDefault();
        setSearchTerm(searchText.trim());
    }

    return (
        <>
            {/* Header */}
            <Header />

            <main>

                {/* Hero Section */}
                <section className="catalog-hero">

                    <Mascot variant="courses" />

                    <div className="catalog-hero-content">
                        <span className="catalog-tag">EXPLORE YOUR POTENTIAL</span>

                        <h2>Explore Courses</h2>

                        <p>
                            Discover new skills, learn from industry experts
                            and find the right course to shape your future.
                        </p>

                        <form className="course-search" onSubmit={handleSearch}>
                            <input
                                type="search"
                                placeholder="Search for courses..."
                                aria-label="Search for courses"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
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
                        {categoryList.map((category) => (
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
                        {courseList.map((course) => (
                            <article className="catalog-card" key={course.slug}>
                                <img src={course.thumbnail} alt={course.title} />

                                <div className="catalog-card-content">
                                    <span className="course-category">{course.tag}</span>
                                    <h3>{course.title}</h3>

                                    <p>{course.summary}</p>

                                    <div className="course-meta">
                                        <span>{"Instructor: " + course.instructor}</span>
                                        <span>{course.duration + " · " + course.level}</span>
                                    </div>

                                    <Link to={"/course-details.html?course=" + course.slug}>View Course</Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    {status !== "done" || courseList.length === 0 ? (
                        <p style={{ textAlign: "center", color: "#6b7280" }}>
                            {status === "loading" && "Loading courses..."}
                            {status === "error" && "Could not load courses. Please try again."}
                            {status === "done" && "No courses found. Try another search."}
                        </p>
                    ) : null}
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
