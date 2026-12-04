const AssignmentFactory = require('../patterns/AssignmentFactory');

describe('AssignmentFactory', () => {

    test('should create a valid assignment', () => {
        const data = {
            title: 'AI Assignment',
            course_id: '1',
            deadline: '2026-12-15'
        };

        const result = AssignmentFactory.createAssignment(data);

        expect(result).toEqual({
            title: 'AI Assignment',
            course_id: 1,
            deadline: '2026-12-15',
            status: 'Pending'
        });
    });

    test('should reject assignment without title', () => {
        expect(() => {
            AssignmentFactory.createAssignment({
                course_id: 1,
                deadline: '2026-12-15'
            });
        }).toThrow('Title, course and deadline are required');
    });

    test('should remove extra spaces from title', () => {
        const result = AssignmentFactory.createAssignment({
            title: '  OS Assignment  ',
            course_id: 1,
            deadline: '2026-12-15'
        });

        expect(result.title).toBe('OS Assignment');
    });

});