const DeadlineStrategy = require('../patterns/DeadlineStrategy');

describe('DeadlineStrategy', () => {

    test('should return Completed for completed assignment', () => {
        expect(
            DeadlineStrategy.getDeadlineStatus('2026-12-01', 'Completed')
        ).toBe('Completed');
    });

    test('should return Overdue for past deadline', () => {
        expect(
            DeadlineStrategy.getDeadlineStatus('2020-01-01', 'Pending')
        ).toBe('Overdue');
    });

    test('should return On Track for future deadline', () => {
        expect(
            DeadlineStrategy.getDeadlineStatus('2099-12-31', 'Pending')
        ).toBe('On Track');
    });

});