const courseForm = document.getElementById('courseForm');
const courseList = document.getElementById('courseList');

let courses = [];
let editId = null;

// Load courses from database
async function loadCourses() {
    const response = await fetch('/api/courses');
    courses = await response.json();
    displayCourses();
}

// Add or update course
courseForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const name = document.getElementById('courseName').value;
    const code = document.getElementById('courseCode').value;

    const course = { name, code };

    try {
        const url = editId
            ? `/api/courses/${editId}`
            : '/api/courses';

        const method = editId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(course)
        });

        if (!response.ok) {
            throw new Error('Could not save course');
        }

        editId = null;
        courseForm.reset();
        loadCourses();

    } catch (error) {
        alert(error.message);
    }
});

// Display courses
function displayCourses() {
    courseList.innerHTML = '';

    courses.forEach(function(course) {
        courseList.innerHTML += `
            <div class="card">
                <h3>${course.name}</h3>
                <p>${course.code}</p>
                <button onclick="editCourse(${course.id})">Edit</button>
                <button onclick="deleteCourse(${course.id})">Delete</button>
            </div>
        `;
    });
}

// Edit course
function editCourse(id) {
    const course = courses.find(c => c.id === id);

    document.getElementById('courseName').value = course.name;
    document.getElementById('courseCode').value = course.code;

    editId = id;
}

// Delete course
async function deleteCourse(id) {
    if (!confirm('Are you sure you want to delete this course?')) {
        return;
    }

    try {
        const response = await fetch(`/api/courses/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Could not delete course');
        }

        loadCourses();

    } catch (error) {
        alert(error.message);
    }
}

// Initial load
loadCourses();