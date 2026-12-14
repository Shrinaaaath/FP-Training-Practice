import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";
import Mascot from "../components/Mascot.jsx";
import { api } from "../js/api.js";
import { useAuth } from "../context/AuthContext.jsx";

function CourseDetails() {
    // Identify selected course from URL (?course=web); unknown or missing -> web
    const [params] = useSearchParams();

    const selectedCourse = params.get("course") || "web";

    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // The course comes from the backend (MongoDB). null = still loading.
    const [course, setCourse] = useState(null);

    useEffect(() => {
        setCourse(null);

        api("/courses/" + encodeURIComponent(selectedCourse))
            .then((data) => setCourse(data.course))
            .catch(() => {
                // Unknown course: show the web course, like the original page did
                api("/courses/web")
                    .then((data) => setCourse(data.course))
                    .catch(() => {});
            });
    }, [selectedCourse]);

    usePage({
        title: course ? course.title + " - NEXORA" : "Course Details - NEXORA",
        bodyClass: "course-details-page",
        viewport: true,
    });

    // "Enroll" buttons: enrol when logged in, otherwise go to the login page
    async function handleEnroll(e) {
        if (!user || !course) {
            // Link goes to /login.html; remember this page so login brings us back
            return;
        }

        e.preventDefault();

        try {
            await api("/enrollments", { method: "POST", body: { courseSlug: course.slug } });
            alert("You are enrolled in " + course.title + "!");
        } catch (err) {
            alert(err.message);
        }

        navigate("/my-learning.html");
    }

    const loginLink = { pathname: "/login.html" };
    const loginState = { from: location.pathname + location.search };

    const outcomes = course ? course.outcomes : [];
    const curriculum = course ? course.curriculum : [];
    const schedule = course && course.schedule ? course.schedule : [];

    return (
        <>
            {/* Header */}
            <Header />


            <main>

                {/* Course Hero Section */}
                <section className="details-hero">

                    <div className="details-hero-content">

                        <span className="details-category" id="course-category">{course ? course.category : ""}</span>

                        <h2 id="course-title">{course ? course.title : "Loading Course..."}</h2>

                        <p id="course-subtitle">{course ? course.subtitle : ""}</p>

                        <div className="course-information">

                            <span id="course-instructor">{course ? "Instructor: " + course.instructor : ""}</span>

                            <span id="course-duration">{course ? "Duration: " + course.duration : ""}</span>

                            <span id="course-level">{course ? "Level: " + course.level : ""}</span>

                        </div>

                        <Link to={loginLink} state={loginState} onClick={handleEnroll} className="details-enroll-btn">
                            Enroll Now
                        </Link>

                    </div>

                    <div className="details-hero-image">
                        <img id="course-image" src={course ? course.image : ""} alt={course ? course.title : "Course Image"} />
                        <Mascot variant="details" />
                    </div>

                </section>


                {/* About Course */}
                <section className="details-about">

                    <div className="details-section-heading">

                        <span className="section-tag">COURSE OVERVIEW</span>

                        <h2>About This Course</h2>

                        <p id="course-description">{course ? course.description : ""}</p>

                    </div>

                </section>


                {/* Learning Outcomes */}
                <section className="details-learning">

                    <div className="details-section-heading">

                        <span className="section-tag">YOUR LEARNING JOURNEY</span>

                        <h2>What You Will Learn</h2>

                        <p>Explore the important skills and concepts covered in this course.</p>

                    </div>

                    <div className="learning-grid" id="learning-outcomes">
                        {outcomes.map((item, index) => (
                            <article className="learning-card" key={item}>
                                <span className="learning-number">{String(index + 1).padStart(2, "0")}</span>
                                <h3>{item}</h3>
                            </article>
                        ))}
                    </div>

                </section>


                {/* Course Curriculum */}
                <section className="details-curriculum">

                    <div className="details-section-heading">

                        <span className="section-tag">COURSE CONTENT</span>

                        <h2>Course Curriculum</h2>

                        <p>Follow a structured learning path designed to build your knowledge step by step.</p>

                    </div>

                    <div className="curriculum-grid" id="course-curriculum">
                        {curriculum.map((module, index) => (
                            <article className="curriculum-card" key={module.title}>
                                <span className="module-number">MODULE {String(index + 1).padStart(2, "0")}</span>
                                <h3>{module.title}</h3>
                                <p>{module.description}</p>
                            </article>
                        ))}
                    </div>

                </section>


                {/* Course Schedule */}
                {schedule.length > 0 && (
                <section className="details-schedule">

                    <div className="details-section-heading">

                        <span className="section-tag">COURSE PLANNER</span>

                        <h2>Course Schedule</h2>

                        <p>{"A week-by-week plan for the " + course.duration.toLowerCase() + " of this course."}</p>

                    </div>

                    <div className="schedule-timeline" id="course-schedule">
                        {schedule.map((item) => (
                            <div className="schedule-item" key={item.week}>
                                <span className="schedule-marker">{item.week}</span>

                                <div className="schedule-content">
                                    <span className="schedule-week">WEEK {String(item.week).padStart(2, "0")}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>

                                    <ul className="schedule-sessions">
                                        {item.sessions.map((session) => (
                                            <li key={session}>{session}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                </section>
                )}


                {/* Enrollment CTA */}
                <section className="details-cta">

                    <span className="section-tag">START YOUR JOURNEY</span>

                    <h2 id="cta-title">
                        {course ? "Ready to Learn " + course.category + "?" : "Ready to Start Learning?"}
                    </h2>

                    <p id="cta-description">
                        {course
                            ? "Start your learning journey with " + course.title +
                              " and develop skills for your future."
                            : "Take the next step towards building your skills and achieving your goals."}
                    </p>

                    <Link to={loginLink} state={loginState} onClick={handleEnroll} className="details-cta-btn">
                        Enroll in This Course
                    </Link>

                </section>

            </main>


            {/* Footer */}
            <Footer />
        </>
    );
}

export default CourseDetails;
