import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";
import Mascot from "../components/Mascot.jsx";
import { filterCourses, sortCourses } from "../js/my-learning.js";
import { api } from "../js/api.js";

const filters = [
    { filter: "all", label: "All Courses" },
    { filter: "progress", label: "In Progress" },
    { filter: "completed", label: "Completed" },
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

    // Your enrolments and weekly activity come from the backend (MongoDB)
    const [enrollments, setEnrollments] = useState([]);
    const [overview, setOverview] = useState({ inProgress: 0, completed: 0, averageProgress: 0 });
    const [activity, setActivity] = useState(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        Promise.all([api("/enrollments"), api("/activity")])
            .then(([enrollmentData, activityData]) => {
                setEnrollments(enrollmentData.enrollments);
                setOverview(enrollmentData.stats);
                setActivity(activityData.activity);
            })
            .catch(() => {})
            .finally(() => setLoaded(true));
    }, []);

    // Cards in their original order (the "Default" sort)
    const courseCards = enrollments.map((item) => ({
        slug: item.course.slug,
        status: item.status,
        progress: String(item.progress),
        name: item.course.title,
        img: item.course.thumbnail,
        alt: item.course.title,
        category: item.course.tag,
        text: item.course.summary,
        instructor: "Instructor: " + item.course.instructor,
        details: item.course.duration + " · " + item.course.level,
        progressLabel: item.status === "completed" ? "Completed" : item.progress + "%",
        modules: item.modulesCompleted + " / " + item.totalModules + " Modules",
        modulesOf: item.modulesCompleted + " of " + item.totalModules + " modules",
        width: item.progress + "%",
        linkText: item.status === "completed" ? "Review Course →" : "Continue Course →",
    }));

    const sortedCards = sortCourses(courseCards, sortValue);

    // "Continue Learning" shows the first course that is still in progress
    const continueCard = courseCards.find((card) => card.status === "progress");

    // Weekly goal numbers
    const goalHours = activity ? activity.weeklyGoalHours : 4;
    const weeklyHours = activity ? activity.weeklyHours : 0;
    const goalPercent = goalHours > 0 ? Math.min(100, Math.round((weeklyHours / goalHours) * 100)) : 0;
    const activityDays = activity ? activity.days : [];
    const streak = activity ? activity.streak : 0;

    const stats = [
        { icon: "📚", value: String(overview.inProgress), label: "Courses in Progress", note: "Currently enrolled" },
        { icon: "📈", value: overview.averageProgress + "%", label: "Average Progress", note: "Across active courses" },
        { icon: "🏆", value: String(overview.completed), label: "Completed Courses", note: "In this course library" },
        { icon: "🎯", value: goalPercent + "%", label: "Weekly Goal", note: weeklyHours + " of " + goalHours + " learning hours" },
    ];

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

                
                    <Mascot variant="learning" />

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
                {continueCard && (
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
                            <img src={continueCard.img} alt={continueCard.alt} />

                            <span className="continue-badge">IN PROGRESS</span>
                        </div>


                        <div className="continue-card-content">

                            <span className="course-category">{continueCard.category}</span>

                            <h3>{continueCard.name}</h3>

                            <p>{continueCard.text}</p>

                            <div className="continue-details">
                                <span>{continueCard.instructor}</span>
                                <span>{continueCard.details}</span>
                            </div>


                            <div className="learning-progress-heading">
                                <strong>{continueCard.progress + "% Completed"}</strong>
                                <span>{continueCard.modulesOf}</span>
                            </div>

                            <div className="learning-progress-track">
                                <span style={{ width: continueCard.width }}></span>
                            </div>


                            <Link to={"/course-details.html?course=" + continueCard.slug} className="continue-btn">
                                Continue Learning →
                            </Link>

                        </div>

                    </div>

                </section>
                )}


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
                                key={card.slug}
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

                                    <Link to={"/course-details.html?course=" + card.slug}>{card.linkText}</Link>

                                </div>

                            </article>
                        ))}
                    </div>


                    {/* Empty Search Result */}
                    <p className="no-courses-message" id="noCoursesMessage" hidden={!loaded || visibleCount !== 0}>
                        {courseCards.length === 0
                            ? "You have not enrolled in any courses yet. Explore the courses to get started."
                            : "No courses found. Try another search or filter."}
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

                            <div
                                className="goal-progress-circle"
                                style={{
                                    background:
                                        "conic-gradient(var(--primary) 0deg " + goalPercent * 3.6 +
                                        "deg, #e7e5f5 " + goalPercent * 3.6 + "deg 360deg)",
                                }}
                            >
                                <div className="goal-circle-inner">
                                    <strong>{goalPercent + "%"}</strong>
                                    <span>Completed</span>
                                </div>
                            </div>

                            <div className="goal-hours">
                                <strong>{weeklyHours + " / " + goalHours + " Hours"}</strong>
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
                                <strong>{"🔥 " + streak + " Day Streak"}</strong>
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
