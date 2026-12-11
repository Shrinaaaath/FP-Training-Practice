import { Link, useSearchParams } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";
import { courses } from "../js/course-data.js";

function CourseDetails() {
    // Identify selected course from URL (?course=web)
    const [params] = useSearchParams();

    const selectedCourse = params.get("course");

    const course = courses[selectedCourse] || courses.web;

    usePage({
        title: course.title + " - NEXORA",
        bodyClass: "course-details-page",
        viewport: true,
    });

    return (
        <>
            {/* Header */}
            <Header />


            <main>

                {/* Course Hero Section */}
                <section className="details-hero">

                    <div className="details-hero-content">

                        <span className="details-category" id="course-category">{course.category}</span>

                        <h2 id="course-title">{course.title}</h2>

                        <p id="course-subtitle">{course.subtitle}</p>

                        <div className="course-information">

                            <span id="course-instructor">{"Instructor: " + course.instructor}</span>

                            <span id="course-duration">{"Duration: " + course.duration}</span>

                            <span id="course-level">{"Level: " + course.level}</span>

                        </div>

                        <Link to="/login.html" className="details-enroll-btn">
                            Enroll Now
                        </Link>

                    </div>

                    <div className="details-hero-image">
                        <img id="course-image" src={course.image} alt={course.title} />
                    </div>

                </section>


                {/* About Course */}
                <section className="details-about">

                    <div className="details-section-heading">

                        <span className="section-tag">COURSE OVERVIEW</span>

                        <h2>About This Course</h2>

                        <p id="course-description">{course.description}</p>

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
                        {course.outcomes.map((item, index) => (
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
                        {course.curriculum.map((module, index) => (
                            <article className="curriculum-card" key={module.title}>
                                <span className="module-number">MODULE {String(index + 1).padStart(2, "0")}</span>
                                <h3>{module.title}</h3>
                                <p>{module.description}</p>
                            </article>
                        ))}
                    </div>

                </section>


                {/* Enrollment CTA */}
                <section className="details-cta">

                    <span className="section-tag">START YOUR JOURNEY</span>

                    <h2 id="cta-title">{"Ready to Learn " + course.category + "?"}</h2>

                    <p id="cta-description">
                        {"Start your learning journey with " + course.title +
                            " and develop skills for your future."}
                    </p>

                    <Link to="/login.html" className="details-cta-btn">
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
