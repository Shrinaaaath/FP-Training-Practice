import { useEffect } from "react";

// Reproduces what each original HTML page set in <head> / <body>:
// the <title>, the <body class="...-page"> (the CSS depends on it)
// and, for the pages that had one, the viewport meta tag.
function usePage({ title, bodyClass, viewport }) {
    useEffect(() => {
        document.title = title;
        document.body.className = bodyClass;

        let meta = document.querySelector('meta[name="viewport"]');
        if (viewport) {
            if (!meta) {
                meta = document.createElement("meta");
                meta.name = "viewport";
                document.head.appendChild(meta);
            }
            meta.content = "width=device-width, initial-scale=1.0";
        } else if (meta) {
            meta.remove();
        }

        return () => {
            document.body.className = "";
        };
    }, [title, bodyClass, viewport]);
}

export default usePage;
