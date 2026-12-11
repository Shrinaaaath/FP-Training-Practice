import { Link } from "react-router-dom";

// Header is identical on every page; only the home page marks "Home" as active.
function Header({ homeActive = false }) {
    return (
        <header>
            <h1>NEXORA</h1>

            <nav>
                <Link to="/index.html" className={homeActive ? "active" : undefined}>Home</Link>
                <Link to="/courses.html">Courses</Link>
                <Link to="/my-learning.html">My Learning</Link>
                <Link to="/profile.html">Profile</Link>
                <Link to="/login.html">Login</Link>
            </nav>
        </header>
    );
}

export default Header;
