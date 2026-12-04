const assignmentForm = document.getElementById('assignmentForm');
const assignmentList = document.getElementById('assignmentList');
const courseField = document.getElementById('assignmentCourse');

let assignments = [];
let courses = [];
let editId = null;

// Load courses into dropdown
async function loadCourses() {
    const response = await fetch('/api/courses');
    courses = await response.json();

    const select = document.createElement('select');
    select.id = 'assignmentCourse';
    select.required = true;

    select.innerHTML = '<option value="">Select Course</option>';

    courses.forEach(course => {
        select.innerHTML += `
            <option value="${course.id}">${course.name}</option>
        `;
    });

    courseField.replaceWith(select);
}

// Load assignments from database
async function loadAssignments() {
    const response = await fetch('/api/assignments');
    assignments = await response.json();
    displayAssignments();
}

// Add or update assignment
assignmentForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const assignment = {
        title: document.getElementById('assignmentTitle').value,
        course_id: document.getElementById('assignmentCourse').value,
        deadline: document.getElementById('deadline').value,
        status: editId
            ? assignments.find(a => a.id === editId).status
            : 'Pending'
    };

    try {
        const response = await fetch(
            editId ? `/api/assignments/${editId}` : '/api/assignments',
            {
                method: editId ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(assignment)
            }
        );

        if (!response.ok) {
            throw new Error('Could not save assignment');
        }

        editId = null;
        assignmentForm.reset();
        await loadAssignments();

    } catch (error) {
        alert(error.message);
    }
});

// Display assignments and track deadlines
function displayAssignments() {
    assignmentList.innerHTML = '';

    assignments.forEach(assignment => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const deadlineDate = new Date(assignment.deadline);
        deadlineDate.setHours(0, 0, 0, 0);

        const isOverdue =
            deadlineDate < today && assignment.status !== 'Completed';

        const deadlineStatus = isOverdue
            ? '<p style="color:red; font-weight:bold;">OVERDUE!</p>'
            : '<p style="color:green;">On Track</p>';

        assignmentList.innerHTML += `
            <div class="card">
                <h3>${assignment.title}</h3>
                <p>Course: ${assignment.course_name || 'N/A'}</p>
                <p>Deadline: ${assignment.deadline.slice(0, 10)}</p>
                <p>Status: ${assignment.status}</p>
                ${deadlineStatus}

                <select onchange="updateStatus(${assignment.id}, this.value)">
                    <option value="Pending" ${assignment.status === 'Pending' ? 'selected' : ''}>Pending</option>
                    <option value="In Progress" ${assignment.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                    <option value="Completed" ${assignment.status === 'Completed' ? 'selected' : ''}>Completed</option>
                </select>

                <button onclick="editAssignment(${assignment.id})">Edit</button>
                <button onclick="deleteAssignment(${assignment.id})">Delete</button>
            </div>
        `;
    });
}

// Update status
async function updateStatus(id, status) {
    const assignment = assignments.find(a => a.id === id);

    try {
        const response = await fetch(`/api/assignments/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: assignment.title,
                course_id: assignment.course_id,
                deadline: assignment.deadline.slice(0, 10),
                status: status
            })
        });

        if (!response.ok) {
            throw new Error('Could not update status');
        }

        await loadAssignments();

    } catch (error) {
        alert(error.message);
    }
}

// Edit assignment
function editAssignment(id) {
    const assignment = assignments.find(a => a.id === id);

    document.getElementById('assignmentTitle').value = assignment.title;
    document.getElementById('assignmentCourse').value = assignment.course_id;
    document.getElementById('deadline').value = assignment.deadline.slice(0, 10);

    editId = id;
}

// Delete assignment
async function deleteAssignment(id) {
    if (!confirm('Are you sure you want to delete this assignment?')) {
        return;
    }

    try {
        const response = await fetch(`/api/assignments/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Could not delete assignment');
        }

        await loadAssignments();

    } catch (error) {
        alert(error.message);
    }
}

// Initial loading
async function initialize() {
    try {
        await loadCourses();
        await loadAssignments();
    } catch (error) {
        alert('Could not load data: ' + error.message);
    }
}

initialize();