export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

export const isDeadlineThisQuarter = (deadlineDateString) => {
    if (!deadlineDateString) return false;

    const today = new Date();
    const deadline = new Date(deadlineDateString);

    // Calculate months difference
    const monthDiff = (deadline.getFullYear() - today.getFullYear()) * 12 +
        (deadline.getMonth() - today.getMonth());

    // Return true if deadline is within next 3 months and not in the past
    return monthDiff >= 0 && monthDiff <= 3;
};
