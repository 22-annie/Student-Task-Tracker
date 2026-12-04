class AssignmentFactory {
    static createAssignment(data) {
        const { title, course_id, deadline, status } = data;

        if (!title || !course_id || !deadline) {
            throw new Error('Title, course and deadline are required');
        }

        return {
            title: title.trim(),
            course_id: Number(course_id),
            deadline,
            status: status || 'Pending'
        };
    }
}

module.exports = AssignmentFactory;