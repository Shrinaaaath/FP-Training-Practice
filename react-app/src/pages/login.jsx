import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";
import { countries, isValidEmail, isValidCountry } from "../js/login.js";
import { api } from "../js/api.js";
import { useAuth } from "../context/AuthContext.jsx";

// Red error text shown under a field (same look as the original showError)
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

function Login() {
    usePage({
        title: "Login - NEXORA",
        bodyClass: "login-page",
        viewport: false,
    });

    const { setUser } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // After logging in, go back to the page the visitor wanted (or My Learning)
    const goAfterLogin = (location.state && location.state.from) || "/my-learning.html";

    // Login form values and errors
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    const [loginErrors, setLoginErrors] = useState({});

    // Sign up form values and errors
    const [signupName, setSignupName] = useState("");
    const [signupEmail, setSignupEmail] = useState("");
    const [signupCountry, setSignupCountry] = useState("");
    const [signupPassword, setSignupPassword] = useState("");
    const [signupErrors, setSignupErrors] = useState({});

    // Login form
    async function handleLogin(e) {
        e.preventDefault();

        var errors = {};
        var email = loginEmail.trim();

        if (email === "") {
            errors.email = "Email is required.";
        } else if (!isValidEmail(email)) {
            errors.email = "Enter a valid email address.";
        }

        if (loginPassword === "") {
            errors.password = "Password is required.";
        } else if (loginPassword.length < 6) {
            errors.password = "Password must be at least 6 characters.";
        }

        if (Object.keys(errors).length > 0) {
            setLoginErrors(errors);
            return;
        }

        try {
            // The backend checks the account and sets the login cookie
            const data = await api("/auth/login", {
                method: "POST",
                body: { email: email, password: loginPassword },
            });

            setLoginErrors({});
            alert("Login successful!");
            setLoginEmail("");
            setLoginPassword("");
            setUser(data.user);
            navigate(goAfterLogin);
        } catch (err) {
            setLoginErrors(
                Object.keys(err.errors).length > 0 ? err.errors : { password: err.message }
            );
        }
    }


    // Sign up form
    async function handleSignup(e) {
        e.preventDefault();

        var errors = {};
        var email = signupEmail.trim();

        if (signupName.trim() === "") {
            errors.name = "Full name is required.";
        }

        if (email === "") {
            errors.email = "Email is required.";
        } else if (!isValidEmail(email)) {
            errors.email = "Enter a valid email address.";
        }

        if (signupCountry.trim() === "") {
            errors.country = "Country is required.";
        } else if (!isValidCountry(signupCountry.trim())) {
            errors.country = "Enter a valid country name.";
        }

        if (signupPassword === "") {
            errors.password = "Password is required.";
        } else if (signupPassword.length < 6) {
            errors.password = "Password must be at least 6 characters.";
        }

        if (Object.keys(errors).length > 0) {
            setSignupErrors(errors);
            return;
        }

        try {
            // The backend saves the account (password hashed) in MongoDB
            const data = await api("/auth/register", {
                method: "POST",
                body: {
                    name: signupName.trim(),
                    email: email,
                    country: signupCountry.trim(),
                    password: signupPassword,
                },
            });

            setSignupErrors({});
            alert("Account created successfully!");
            setSignupName("");
            setSignupEmail("");
            setSignupCountry("");
            setSignupPassword("");
            setUser(data.user);
            navigate(goAfterLogin);
        } catch (err) {
            setSignupErrors(
                Object.keys(err.errors).length > 0 ? err.errors : { email: err.message }
            );
        }
    }


    return (
        <>
            <Header />

            <main>

                <section>
                    <h2>Welcome Back!</h2>
                    <p>Login to continue your learning journey.</p>

                    <form id="login-form" noValidate onSubmit={handleLogin}>
                        <label htmlFor="login-email">Email Address</label>
                        <input
                            type="email"
                            id="login-email"
                            name="email"
                            required
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                        />
                        <ErrorMsg message={loginErrors.email} />

                        <label htmlFor="login-password">Password</label>
                        <input
                            type="password"
                            id="login-password"
                            name="password"
                            required
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                        />
                        <ErrorMsg message={loginErrors.password} />

                        <button type="submit">Login</button>
                    </form>
                </section>

                <section>
                    <h2>Create Your Account</h2>
                    <p>Join NEXORA and start learning today.</p>

                    <form id="signup-form" noValidate onSubmit={handleSignup}>
                        <label htmlFor="signup-name">Full Name</label>
                        <input
                            type="text"
                            id="signup-name"
                            name="name"
                            required
                            value={signupName}
                            onChange={(e) => setSignupName(e.target.value)}
                        />
                        <ErrorMsg message={signupErrors.name} />

                        <label htmlFor="signup-email">Email Address</label>
                        <input
                            type="email"
                            id="signup-email"
                            name="email"
                            required
                            value={signupEmail}
                            onChange={(e) => setSignupEmail(e.target.value)}
                        />
                        <ErrorMsg message={signupErrors.email} />

                        <label htmlFor="signup-country">Country</label>
                        <input
                            type="text"
                            id="signup-country"
                            name="country"
                            list="country-list"
                            autoComplete="off"
                            value={signupCountry}
                            onChange={(e) => setSignupCountry(e.target.value)}
                        />
                        <datalist id="country-list">
                            {countries.map((c) => (
                                <option key={c} value={c} />
                            ))}
                        </datalist>
                        <ErrorMsg message={signupErrors.country} />

                        <label htmlFor="signup-password">Create Password</label>
                        <input
                            type="password"
                            id="signup-password"
                            name="password"
                            required
                            value={signupPassword}
                            onChange={(e) => setSignupPassword(e.target.value)}
                        />
                        <ErrorMsg message={signupErrors.password} />

                        <button type="submit">Sign Up</button>
                    </form>
                </section>

            </main>

            <Footer />
        </>
    );
}

export default Login;
