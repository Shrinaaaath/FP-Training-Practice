import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Chatbot from "./components/Chatbot.jsx";
import Index from "./pages/index.jsx";
import Courses from "./pages/courses.jsx";
import CourseDetails from "./pages/course-details.jsx";
import MyLearning from "./pages/my-learning.jsx";
import Profile from "./pages/profile.jsx";
import Login from "./pages/login.jsx";


function App() {
    return (
        <>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/index.html" element={<Index />} />
                <Route path="/courses.html" element={<Courses />} />
                <Route path="/course-details.html" element={<CourseDetails />} />
                <Route path="/my-learning.html" element={<ProtectedRoute><MyLearning /></ProtectedRoute>} />
                <Route path="/profile.html" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/login.html" element={<Login />} />
                <Route path="*" element={<Index />} />
            </Routes>

            {/* chatbot icon: shown on every page */}
            <Chatbot />
        </>
    );
}

export default App;
