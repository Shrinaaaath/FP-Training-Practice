
// =========================================
// NEXORA MY LEARNING - INTERACTIONS
// =========================================

const searchInput = document.getElementById("courseSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

const courseGrid = document.getElementById("courseGrid");

const courseCards = Array.from(
    document.querySelectorAll(".my-course-card")
);

const sortSelect = document.getElementById("courseSort");

const noCoursesMessage = document.getElementById("noCoursesMessage");


// Current filter
let activeFilter = "all";


// =========================================
// FILTER AND SEARCH COURSES
// =========================================

function filterCourses() {

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    courseCards.forEach(card => {

        const courseName = card.dataset.name.toLowerCase();

        const courseStatus = card.dataset.status;

        const matchesSearch = courseName.includes(searchText);

        const matchesFilter =
            activeFilter === "all" ||
            courseStatus === activeFilter;

        const isVisible = matchesSearch && matchesFilter;

        card.hidden = !isVisible;

        if (isVisible) {
            visibleCount++;
        }

    });


    // Show empty message if no results
    noCoursesMessage.hidden = visibleCount !== 0;

}


// =========================================
// FILTER BUTTONS
// =========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Update active filter
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Apply selected filter
        activeFilter = button.dataset.filter;

        filterCourses();

    });

});


// =========================================
// COURSE SEARCH
// =========================================

searchInput.addEventListener("input", () => {

    filterCourses();

});


// =========================================
// SORT COURSES
// =========================================

sortSelect.addEventListener("change", () => {

    const sortValue = sortSelect.value;

    const sortedCards = [...courseCards];

    if (sortValue === "high") {

        sortedCards.sort((a, b) => {
            return Number(b.dataset.progress) -
                   Number(a.dataset.progress);
        });

    }

    else if (sortValue === "low") {

        sortedCards.sort((a, b) => {
            return Number(a.dataset.progress) -
                   Number(b.dataset.progress);
        });

    }

    else if (sortValue === "name") {

        sortedCards.sort((a, b) => {
            return a.dataset.name.localeCompare(b.dataset.name);
        });

    }

    else {

        // Restore original course order
        sortedCards.sort((a, b) => {
            return courseCards.indexOf(a) -
                   courseCards.indexOf(b);
        });

    }


    // Update course grid
    sortedCards.forEach(card => {
        courseGrid.appendChild(card);
    });

    filterCourses();

});
