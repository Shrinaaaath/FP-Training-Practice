import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// A normal page load starts at the top; do the same on route changes
// (but leave in-page "#anchor" links alone).
function ScrollToTop() {
    const { pathname, search, hash } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo(0, 0);
        }
    }, [pathname, search, hash]);

    return null;
}

export default ScrollToTop;
