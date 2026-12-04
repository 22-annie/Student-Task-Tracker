async function loadDashboard() {
    try {
        const response = await fetch('/api/assignments');
        const assignments = await response.json();

        document.getElementById('totalAssignments').textContent =
            assignments.length;

        document.getElementById('pendingAssignments').textContent =
            assignments.filter(a => a.status === 'Pending').length;

        document.getElementById('completedAssignments').textContent =
            assignments.filter(a => a.status === 'Completed').length;

    } catch (error) {
        console.log('Dashboard loading failed:', error);
    }
}

loadDashboard();