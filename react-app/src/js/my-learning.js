// =========================================
// NEXORA MY LEARNING - INTERACTIONS
// Same search / filter / sort rules as the original my-learning.js,
// written as plain functions so the React page can use them.
// =========================================

// Does a course card match the search text and the active filter?
export function filterCourses(card, searchText, activeFilter) {

    const courseName = card.name.toLowerCase();

    const courseStatus = card.status;

    const matchesSearch = courseName.includes(searchText.toLowerCase().trim());

    const matchesFilter =
        activeFilter === "all" ||
        courseStatus === activeFilter;

    return matchesSearch && matchesFilter;
}


// Return the cards in the order chosen in the "Sort by" select
export function sortCourses(courseCards, sortValue) {

    const sortedCards = [...courseCards];

    if (sortValue === "high") {

        sortedCards.sort((a, b) => {
            return Number(b.progress) - Number(a.progress);
        });

    }

    else if (sortValue === "low") {

        sortedCards.sort((a, b) => {
            return Number(a.progress) - Number(b.progress);
        });

    }

    else if (sortValue === "name") {

        sortedCards.sort((a, b) => {
            return a.name.localeCompare(b.name);
        });

    }

    else {

        // Restore original course order
        sortedCards.sort((a, b) => {
            return courseCards.indexOf(a) - courseCards.indexOf(b);
        });

    }

    return sortedCards;
}
