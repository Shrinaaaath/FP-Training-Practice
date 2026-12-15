// NEXORA chatbot: a small helper that sits in the bottom-right corner.
//
//   - Click the icon to open the chat.
//   - Four quick questions: Login, Courses and My Learning take you to that page,
//     "Give feedback" opens an optional feedback form (rating + comment + email).
//
// It does not need any AI service: the questions are fixed buttons.
// Feedback is saved by the backend (POST /api/feedback).

import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "../js/api.js";
import { isValidEmail } from "../js/login.js";
import { useAuth } from "../context/AuthContext.jsx";

const NAVY = "#211E4D";
const CYAN = "#0EB3D0";

// The quick questions. "to" = page to open, "feedback" = open the feedback form.
const questions = [
    { text: "I want to log in", reply: "Sure! Taking you to the Login page.", to: "/login.html" },
    { text: "Show me the courses", reply: "Great choice! Opening our Courses.", to: "/courses.html" },
    { text: "Take me to My Learning", reply: "Opening your My Learning dashboard.", to: "/my-learning.html" },
    { text: "Give feedback", reply: "We'd love to hear from you!", feedback: true },
];

// Small robot face used as the chat icon and avatar
function RobotFace({ size }) {
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <line x1="32" y1="12" x2="32" y2="6" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="5" r="3.5" fill={CYAN} />
            <rect x="9" y="12" width="46" height="42" rx="15" fill="#FFFFFF" stroke={NAVY} strokeWidth="3.5" />
            <rect x="3" y="26" width="6" height="13" rx="3" fill={CYAN} />
            <rect x="55" y="26" width="6" height="13" rx="3" fill={CYAN} />
            <rect x="15" y="19" width="34" height="28" rx="11" fill={NAVY} />
            <ellipse cx="25" cy="31" rx="4" ry="5" fill={CYAN} />
            <ellipse cx="39" cy="31" rx="4" ry="5" fill={CYAN} />
            <circle cx="26.2" cy="29.2" r="1.4" fill="#FFFFFF" />
            <circle cx="40.2" cy="29.2" r="1.4" fill="#FFFFFF" />
            <path d="M27 39 Q32 44 37 39" fill="none" stroke={CYAN} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
    );
}

function Chatbot() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();

    const [open, setOpen] = useState(false);
    const [view, setView] = useState("menu"); // "menu" or "feedback"
    const [messages, setMessages] = useState([
        { from: "bot", text: "Hi! I'm Nex, your NEXORA helper. What would you like to do?" },
    ]);

    // feedback form
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState({});
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const bodyRef = useRef(null);
    const timerRef = useRef(null);

    // keep the newest message in view
    useEffect(() => {
        if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
        }
    }, [messages, view, sent, open]);

    // close with the Escape key
    useEffect(() => {
        function onKey(e) {
            if (e.key === "Escape") setOpen(false);
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    useEffect(() => () => clearTimeout(timerRef.current), []);

    function handleQuestion(q) {
        setMessages((list) => [...list, { from: "user", text: q.text }, { from: "bot", text: q.reply }]);

        if (q.feedback) {
            setView("feedback");
            setSent(false);
            return;
        }

        // let the user read the answer for a moment, then open the page
        timerRef.current = setTimeout(() => {
            setOpen(false);
            navigate(q.to);
        }, 700);
    }

    function backToMenu() {
        setView("menu");
        setErrors({});
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const found = {};
        if (rating < 1) {
            found.rating = "Please choose a star rating.";
        }
        if (comment.trim().length > 1000) {
            found.comment = "Comment can be at most 1000 characters.";
        }
        if (!user && email.trim() !== "" && !isValidEmail(email.trim())) {
            found.email = "Enter a valid email address.";
        }
        setErrors(found);
        if (Object.keys(found).length > 0) return;

        setSending(true);
        try {
            await api("/feedback", {
                method: "POST",
                body: {
                    rating,
                    comment: comment.trim(),
                    email: user ? user.email : email.trim(),
                    page: location.pathname,
                },
            });
            setSent(true);
            setRating(0);
            setComment("");
            setEmail("");
            setMessages((list) => [...list, { from: "bot", text: "Thank you! Your feedback was sent." }]);
        } catch (err) {
            setErrors(Object.keys(err.errors || {}).length ? err.errors : { form: err.message });
        }
        setSending(false);
    }

    const shownRating = hoverRating || rating;

    return (
        <div className="chatbot">

            {open && (
                <div className="chatbot-panel" role="dialog" aria-label="NEXORA chat">

                    <div className="chatbot-header">
                        <span className="chatbot-avatar"><RobotFace size={30} /></span>
                        <div className="chatbot-title">
                            <strong>Nex</strong>
                            <span>NEXORA helper</span>
                        </div>
                        <button type="button" className="chatbot-close" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
                    </div>

                    <div className="chatbot-body" ref={bodyRef}>

                        {messages.map((m, i) => (
                            <div key={i} className={"chatbot-message chatbot-message-" + m.from}>{m.text}</div>
                        ))}

                        {view === "menu" && (
                            <div className="chatbot-questions">
                                {questions.map((q) => (
                                    <button type="button" key={q.text} className="chatbot-question" onClick={() => handleQuestion(q)}>
                                        {q.text}
                                    </button>
                                ))}
                            </div>
                        )}

                        {view === "feedback" && !sent && (
                            <form className="chatbot-feedback" onSubmit={handleSubmit} noValidate>

                                <p className="chatbot-label">How was your experience?</p>
                                <div className="chatbot-stars" onMouseLeave={() => setHoverRating(0)}>
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <button
                                            type="button"
                                            key={n}
                                            className={n <= shownRating ? "chatbot-star chatbot-star-on" : "chatbot-star"}
                                            onClick={() => setRating(n)}
                                            onMouseEnter={() => setHoverRating(n)}
                                            aria-label={n + (n === 1 ? " star" : " stars")}
                                            aria-pressed={n === rating}
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                                {errors.rating && <p className="chatbot-error">{errors.rating}</p>}

                                <label className="chatbot-label" htmlFor="chatbot-comment">Comment (optional)</label>
                                <textarea
                                    id="chatbot-comment"
                                    rows="3"
                                    maxLength="1000"
                                    placeholder="Tell us what you think..."
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                />
                                {errors.comment && <p className="chatbot-error">{errors.comment}</p>}

                                {!user && (
                                    <>
                                        <label className="chatbot-label" htmlFor="chatbot-email">Email (optional)</label>
                                        <input
                                            id="chatbot-email"
                                            type="email"
                                            placeholder="you@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                        {errors.email && <p className="chatbot-error">{errors.email}</p>}
                                    </>
                                )}

                                {errors.form && <p className="chatbot-error">{errors.form}</p>}

                                <div className="chatbot-actions">
                                    <button type="button" className="chatbot-secondary" onClick={backToMenu}>Back</button>
                                    <button type="submit" className="chatbot-primary" disabled={sending}>
                                        {sending ? "Sending..." : "Send feedback"}
                                    </button>
                                </div>

                            </form>
                        )}

                        {view === "feedback" && sent && (
                            <div className="chatbot-questions">
                                <button type="button" className="chatbot-question" onClick={backToMenu}>Back to questions</button>
                            </div>
                        )}

                    </div>
                </div>
            )}

            <button
                type="button"
                className={open ? "chatbot-toggle chatbot-toggle-open" : "chatbot-toggle"}
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close chat" : "Open chat"}
                aria-expanded={open}
            >
                {open ? <span className="chatbot-toggle-x">×</span> : <RobotFace size={40} />}
            </button>

        </div>
    );
}

export default Chatbot;
