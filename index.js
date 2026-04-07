const courseData = [{
        "id": 1,
        "title": "Web Development Bootcamp",
        "category": "programming"
    },
    {
        "id": 2,
        "title": "Graphic Design Masterclass",
        "category": "design"
    },
    {
        "id": 3,
        "title": "Digital Marketing Strategy",
        "category": "marketing"
    },
    {
        "id": 4,
        "title": "Business Fundamentals",
        "category": "business"
    },
    {
        "id": 5,
        "title": "Python Programming",
        "category": "programming"
    }
];

const coursesContainer = document.getElementById('coursesContainer');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const searchBtn = document.getElementById('searchBtn');
const darkModeToggle = document.getElementById('darkModeToggle');
const enrollForm = document.getElementById('enrollForm');
const courseSelectDropdown = document.getElementById('courseSelect');
const notificationModal = new bootstrap.Modal(document.getElementById('notificationModal'));

function initApp() {
    renderCourses(courseData);
    populateDropdown();
    applySavedTheme();
}

function renderCourses(courses) {
    coursesContainer.innerHTML = '';

    if (courses.length === 0) {
        coursesContainer.innerHTML = '<div class="alert alert-info">No courses found matching your criteria.</div>';
        return;
    }

    courses.forEach(course => {
        const card = document.createElement('div');
        card.className = 'card course-card border-0 shadow-sm rounded-0 bg-white dynamic-bg';
        card.innerHTML = `
            <div class="card-body p-4">
                <h4 class="card-title mb-2">${course.title}</h4>
                <p class="card-text text-muted mb-3">Category: ${course.category}</p>
                <button class="btn btn-secondary px-4">View Details</button>
            </div>
        `;
        coursesContainer.appendChild(card);
    });
}

function populateDropdown() {
    courseData.forEach(course => {
        const option = document.createElement('option');
        option.value = course.title;
        option.textContent = course.title;
        courseSelectDropdown.appendChild(option);
    });
}

function handleSearch() {
    const searchText = searchInput.value.toLowerCase().trim();
    const categoryFilter = categorySelect.value;

    const filteredCourses = courseData.filter(course => {
        const titleMatch = course.title.toLowerCase().includes(searchText);
        const categoryMatch = categoryFilter === 'all' || course.category === categoryFilter;
        return titleMatch && categoryMatch;
    });

    renderCourses(filteredCourses);
}

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');

    if (isDark) {
        darkModeToggle.innerHTML = '☀️ Light Mode';
        darkModeToggle.classList.replace('btn-light', 'btn-dark');
        localStorage.setItem('theme', 'dark');
    } else {
        darkModeToggle.innerHTML = '🌙 Dark Mode';
        darkModeToggle.classList.replace('btn-dark', 'btn-light');
        localStorage.setItem('theme', 'light');
    }
}

function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '☀️ Light Mode';
        darkModeToggle.classList.replace('btn-light', 'btn-dark');
    }
}

darkModeToggle.addEventListener('click', toggleTheme);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

enrollForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload

    let isValid = true;

    const nameInput = document.getElementById('name');
    if (nameInput.value.trim() === '') {
        nameInput.classList.add('is-invalid');
        isValid = false;
    } else {
        nameInput.classList.remove('is-invalid');
        nameInput.classList.add('is-valid');
    }

    const emailInput = document.getElementById('email');
    if (!emailPattern.test(emailInput.value.trim())) {
        emailInput.classList.add('is-invalid');
        isValid = false;
    } else {
        emailInput.classList.remove('is-invalid');
        emailInput.classList.add('is-valid');
    }

    if (courseSelectDropdown.value === '') {
        courseSelectDropdown.classList.add('is-invalid');
        isValid = false;
    } else {
        courseSelectDropdown.classList.remove('is-invalid');
        courseSelectDropdown.classList.add('is-valid');
    }

    const termsCheck = document.getElementById('terms');
    if (!termsCheck.checked) {
        termsCheck.classList.add('is-invalid');
        isValid = false;
    } else {
        termsCheck.classList.remove('is-invalid');
        termsCheck.classList.add('is-valid');
    }

    if (isValid) {
        notificationModal.show();
        setTimeout(() => {
            enrollForm.reset();
            const inputs = enrollForm.querySelectorAll('.form-control, .form-select, .form-check-input');
            inputs.forEach(input => input.classList.remove('is-valid', 'is-invalid'));
        }, 500);
    }
});
initApp();