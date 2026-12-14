import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import logoIcon from "../assets/logo-icon.svg";

// Header is identical on every page; only the home page marks "Home" as active.
// The last link says "Login" when logged out and "Logout" when logged in
// (still 5 links, so the layout and the active-link styling do not change).
function Header({ homeActive = false }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout(e) {
        e.preventDefault();
        await logout();
        navigate("/login.html");
    }

    return (
        <header>
            <h1 className="brand">
                <Link to="/index.html" className="brand-link" aria-label="NEXORA home">
                    <img className="brand-logo" src={logoIcon} alt="" />
                    <span>NEXORA</span>
                </Link>
            </h1>

            <nav>
                <Link to="/index.html" className={homeActive ? "active" : undefined}>Home</Link>
                <Link to="/courses.html">Courses</Link>
                <Link to="/my-learning.html">My Learning</Link>
                <Link to="/profile.html">Profile</Link>
                {user ? (
                    <Link to="/login.html" onClick={handleLogout} title={"Logged in as " + user.name}>Logout</Link>
                ) : (
                    <Link to="/login.html">Login</Link>
                )}
            </nav>
        </header>
    );
}

export default Header;
