class OnTrackStrategy {
    getStatus() {
        return 'On Track';
    }
}

class OverdueStrategy {
    getStatus() {
        return 'Overdue';
    }
}

class DeadlineContext {
    constructor(strategy) {
        this.strategy = strategy;
    }

    executeStrategy() {
        return this.strategy.getStatus();
    }
}

class DeadlineStrategy {
    static getDeadlineStatus(deadline, status) {
        if (status === 'Completed') {
            return 'Completed';
        }

        const today = new Date();
        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0')
        ].join('-');

        const deadlineString = String(deadline).slice(0, 10);

        const strategy = deadlineString < todayString
            ? new OverdueStrategy()
            : new OnTrackStrategy();

        const context = new DeadlineContext(strategy);

        return context.executeStrategy();
    }
}

module.exports = DeadlineStrategy;