import { useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import usePage from "../components/usePage.js";
import {
    countries,
    isValidEmail,
    isValidCountry,
    getUsers,
    getStoredData,
} from "../js/login.js";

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

    // Stored JSON shown in the viewer at the bottom of the page
    const [storedData, setStoredData] = useState(getStoredData);

    function showStoredData() {
        setStoredData(getStoredData());
    }


    // Login form
    function handleLogin(e) {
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

        if (Object.keys(errors).length === 0) {
            var user = getUsers().find(function (u) {
                return u.email === email.toLowerCase() && u.password === loginPassword;
            });

            if (!user) {
                errors.password = "Invalid email or password.";
            } else {
                // remember who is logged in (without the password)
                localStorage.setItem("currentUser", JSON.stringify({
                    name: user.name,
                    email: user.email,
                    country: user.country,
                    loggedInAt: new Date().toISOString()
                }));

                setLoginErrors({});
                alert("Login successful!");
                setLoginEmail("");
                setLoginPassword("");
                showStoredData();
                return;
            }
        }

        setLoginErrors(errors);
    }


    // Sign up form
    function handleSignup(e) {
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

        if (Object.keys(errors).length === 0) {
            var users = getUsers();
            var newEmail = email.toLowerCase();

            if (users.some(function (u) { return u.email === newEmail; })) {
                errors.email = "This email is already registered.";
            } else {
                users.push({
                    name: signupName.trim(),
                    email: newEmail,
                    country: signupCountry.trim(),
                    password: signupPassword,
                    createdAt: new Date().toISOString()
                });
                localStorage.setItem("users", JSON.stringify(users));

                setSignupErrors({});
                alert("Account created successfully!");
                setSignupName("");
                setSignupEmail("");
                setSignupCountry("");
                setSignupPassword("");
                showStoredData();
                return;
            }
        }

        setSignupErrors(errors);
    }


    function handleClearData() {
        localStorage.removeItem("users");
        localStorage.removeItem("currentUser");
        showStoredData();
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

                <section>
                    <h2>Stored Login Details (JSON)</h2>
                    <p>Saved locally in this browser (localStorage).</p>
                    <pre
                        id="stored-data"
                        style={{ background: "#f4f4f4", color: "#222", padding: "12px", overflow: "auto" }}
                    >
                        {JSON.stringify(storedData, null, 2)}
                    </pre>
                    <button type="button" id="clear-data" onClick={handleClearData}>Clear Stored Data</button>
                </section>

            </main>

            <Footer />
        </>
    );
}

export default Login;
