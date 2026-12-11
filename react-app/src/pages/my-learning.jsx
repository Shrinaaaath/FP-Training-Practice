import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";
import { filterCourses, sortCourses } from "../js/my-learning.js";

// Cards in their original order (the "Default" sort)
const courseCards = [
    {
        status: "progress",
        progress: "68",
        name: "Complete Web Development",
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700",
        alt: "Web development workspace",
        category: "DEVELOPMENT",
        text: "Master HTML, CSS, JavaScript and responsive website development.",
        instructor: "Instructor: Madhan Raj",
        progressLabel: "68%",
        modules: "8 / 12 Modules",
        width: "68%",
        linkText: "Continue Course →",
    },
    {
        status: "progress",
        progress: "42",
        name: "Python for Data Science",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700",
        alt: "Data science analytics",
        category: "DATA & ANALYTICS",
        text: "Explore Python programming, data analysis and machine learning.",
        instructor: "Instructor: Perumal",
        progressLabel: "42%",
        modules: "4 / 10 Modules",
        width: "42%",
        linkText: "Continue Course →",
    },
    {
        status: "progress",
        progress: "81",
        name: "UI UX Design Fundamentals",
        img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700",
        alt: "UI UX design workspace",
        category: "DESIGN",
        title: "UI/UX Design Fundamentals",
        text: "Learn wireframing, interface design and user experience principles.",
        instructor: "Instructor: Gopi",
        progressLabel: "81%",
        modules: "7 / 8 Modules",
        width: "81%",
        linkText: "Continue Course →",
    },
    {
        status: "completed",
        progress: "100",
        name: "Artificial Intelligence Basics",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=700",
        alt: "Artificial intelligence technology",
        category: "TECHNOLOGY",
        text: "Understand AI concepts, machine learning and real-world applications.",
        instructor: "Instructor: Ram",
        progressLabel: "Completed",
        modules: "10 / 10 Modules",
        width: "100%",
        linkText: "Review Course →",
    },
];

const filters = [
    { filter: "all", label: "All Courses" },
    { filter: "progress", label: "In Progress" },
    { filter: "completed", label: "Completed" },
];

const stats = [
    { icon: "📚", value: "3", label: "Courses in Progress", note: "Currently enrolled" },
    { icon: "📈", value: "64%", label: "Average Progress", note: "Across active courses" },
    { icon: "🏆", value: "1", label: "Completed Courses", note: "In this course library" },
    { icon: "🎯", value: "75%", label: "Weekly Goal", note: "3 of 4 learning hours" },
];

const activityDays = [
    { day: "Mon", height: "40%" },
    { day: "Tue", height: "75%" },
    { day: "Wed", height: "55%" },
    { day: "Thu", height: "90%" },
    { day: "Fri", height: "65%" },
    { day: "Sat", height: "30%" },
    { day: "Sun", height: "10%" },
];

function MyLearning() {
    usePage({
        title: "My Learning - NEXORA",
        bodyClass: "my-learning-page",
        viewport: false,
    });

    // Search text, current filter and sort order
    const [searchText, setSearchText] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");
    const [sortValue, setSortValue] = useState("default");

    const sortedCards = sortCourses(courseCards, sortValue);

    const visibleCount = sortedCards.filter((card) =>
        filterCourses(card, searchText, activeFilter)
    ).length;

    return (
        <>
            {/* Header */}
            <Header />


            <main>

                {/* 1. Learning Hero */}
                <section className="learning-hero">

                    <div className="learning-hero-content">

                        <span className="learning-tag">YOUR LEARNING DASHBOARD</span>

                        <h2>My Learning</h2>

                        <p>
                            Keep building momentum. Track your progress,
                            continue your courses and achieve your learning goals.
                        </p>

                        <div className="learning-hero-actions">
                            <a href="#my-courses" className="learning-primary-btn">
                                Explore My Courses
                            </a>

                            <Link to="/courses.html" className="learning-secondary-btn">
                                Discover More Courses
                            </Link>
                        </div>

                    </div>

                </section>


                {/* 2. Learning Overview */}
                <section className="learning-overview">

                    <div className="learning-section-heading">

                        <span className="learning-section-tag">YOUR PERFORMANCE</span>

                        <h2>Learning Overview</h2>

                        <p>A quick look at your current learning journey.</p>

                    </div>


                    <div className="learning-stats">
                        {stats.map((stat) => (
                            <div className="learning-stat-card" key={stat.label}>
                                <div className="stat-icon">{stat.icon}</div>
                                <strong>{stat.value}</strong>
                                <span>{stat.label}</span>
                                <small>{stat.note}</small>
                            </div>
                        ))}
                    </div>

                </section>


                {/* 3. Continue Learning */}
                <section className="continue-learning">

                    <div className="learning-section-heading">

                        <span className="learning-section-tag">PICK UP WHERE YOU LEFT OFF</span>

                        <h2>Continue Learning</h2>

                        <p>
                            Your ongoing courses are waiting.
                            Continue where you last stopped.
                        </p>

                    </div>


                    <div className="continue-card">

                        <div className="continue-card-image">
                            <img
                                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
                                alt="Web development learning workspace"
                            />

                            <span className="continue-badge">IN PROGRESS</span>
                        </div>


                        <div className="continue-card-content">

                            <span className="course-category">DEVELOPMENT</span>

                            <h3>Complete Web Development</h3>

                            <p>
                                Continue learning HTML, CSS and JavaScript
                                to build modern and responsive websites.
                            </p>

                            <div className="continue-details">
                                <span>Instructor: Madhan Raj</span>
                                <span>Next: JavaScript Fundamentals</span>
                            </div>


                            <div className="learning-progress-heading">
                                <strong>68% Completed</strong>
                                <span>8 of 12 modules</span>
                            </div>

                            <div className="learning-progress-track">
                                <span style={{ width: "68%" }}></span>
                            </div>


                            <Link to="/course-details.html" className="continue-btn">
                                Continue Learning →
                            </Link>

                        </div>

                    </div>

                </section>


                {/* 4. My Course Library */}
                <section className="my-courses-section" id="my-courses">

                    <div className="learning-section-heading">

                        <span className="learning-section-tag">YOUR PERSONAL LIBRARY</span>

                        <h2>My Courses</h2>

                        <p>
                            Manage your enrolled courses and monitor
                            your progress in one place.
                        </p>

                    </div>


                    {/* Search and Filters */}
                    <div className="course-library-controls">

                        <div className="library-search">
                            <input
                                type="search"
                                id="courseSearch"
                                placeholder="Search your courses..."
                                aria-label="Search your courses"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                            />
                        </div>


                        <div className="course-filters">
                            {filters.map((item) => (
                                <button
                                    key={item.filter}
                                    className={
                                        activeFilter === item.filter
                                            ? "filter-btn active"
                                            : "filter-btn"
                                    }
                                    type="button"
                                    data-filter={item.filter}
                                    onClick={() => setActiveFilter(item.filter)}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>


                        <div className="course-sort">

                            <label htmlFor="courseSort">Sort by:</label>

                            <select
                                id="courseSort"
                                value={sortValue}
                                onChange={(e) => setSortValue(e.target.value)}
                            >
                                <option value="default">Default</option>
                                <option value="high">Highest Progress</option>
                                <option value="low">Lowest Progress</option>
                                <option value="name">Course Name</option>
                            </select>

                        </div>

                    </div>


                    {/* Course Cards */}
                    <div className="my-courses-grid" id="courseGrid">
                        {sortedCards.map((card) => (
                            <article
                                className="my-course-card"
                                key={card.name}
                                data-status={card.status}
                                data-progress={card.progress}
                                data-name={card.name}
                                hidden={!filterCourses(card, searchText, activeFilter)}
                            >

                                <img src={card.img} alt={card.alt} />

                                <div className="my-course-content">

                                    <span className="course-category">{card.category}</span>

                                    <h3>{card.title || card.name}</h3>

                                    <p>{card.text}</p>

                                    <div className="course-instructor">
                                        {card.instructor}
                                    </div>

                                    <div className="course-progress-info">
                                        <strong>{card.progressLabel}</strong>
                                        <span>{card.modules}</span>
                                    </div>

                                    <div className="learning-progress-track">
                                        <span style={{ width: card.width }}></span>
                                    </div>

                                    <Link to="/course-details.html">{card.linkText}</Link>

                                </div>

                            </article>
                        ))}
                    </div>


                    {/* Empty Search Result */}
                    <p className="no-courses-message" id="noCoursesMessage" hidden={visibleCount !== 0}>
                        No courses found. Try another search or filter.
                    </p>

                </section>


                {/* 5. Learning Activity */}
                <section className="learning-activity">

                    <div className="learning-section-heading">

                        <span className="learning-section-tag">STAY CONSISTENT</span>

                        <h2>Your Learning Activity</h2>

                        <p>
                            Build a consistent learning routine
                            and stay focused on your goals.
                        </p>

                    </div>


                    <div className="activity-layout">


                        {/* Weekly Goal */}
                        <div className="weekly-goal-card">

                            <span className="activity-label">WEEKLY LEARNING GOAL</span>

                            <h3>You're making progress!</h3>

                            <p>
                                Keep learning consistently.
                                You're close to achieving this week's target.
                            </p>

                            <div className="goal-progress-circle">
                                <div className="goal-circle-inner">
                                    <strong>75%</strong>
                                    <span>Completed</span>
                                </div>
                            </div>

                            <div className="goal-hours">
                                <strong>3 / 4 Hours</strong>
                                <span>Weekly learning target</span>
                            </div>

                        </div>


                        {/* Weekly Activity */}
                        <div className="weekly-activity-card">

                            <h3>Weekly Learning Activity</h3>

                            <p>Your sample learning activity throughout the week.</p>

                            <div className="activity-days">
                                {activityDays.map((item) => (
                                    <div className="activity-day" key={item.day}>
                                        <div className="activity-bar">
                                            <span style={{ height: item.height }}></span>
                                        </div>
                                        <small>{item.day}</small>
                                    </div>
                                ))}
                            </div>

                            <div className="activity-footer">
                                <span>Keep up your learning streak!</span>
                                <strong>🔥 5 Day Streak</strong>
                            </div>

                        </div>

                    </div>

                </section>


                {/* 6. Explore More Courses */}
                <section className="learning-cta">

                    <h2>Ready for Your Next Learning Adventure?</h2>

                    <p>
                        Discover new subjects, expand your knowledge
                        and unlock more opportunities with NEXORA.
                    </p>

                    <Link to="/courses.html">Explore More Courses →</Link>

                </section>

            </main>


            {/* Footer */}
            <Footer />
        </>
    );
}

export default MyLearning;
