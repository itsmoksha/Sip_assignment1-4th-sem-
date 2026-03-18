const validateStudentData = (data) => {
    const { name, email, course, year } = data;
    
    if (!name || typeof name !== 'string' || name.trim() === '') {
        return 'Name is required and must be a non-empty string.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email)) {
        return 'A valid email is required.';
    }
    if (!course || typeof course !== 'string' || course.trim() === '') {
        return 'Course is required and must be a non-empty string.';
    }
    if (year === undefined || typeof year !== 'number' || year < 1 || year > 4) {
        return 'Year is required and must be a number between 1 and 4.';
    }
    
    return null; // No errors
};

const validatePartialStudentData = (data) => {
    const { name, email, course, year } = data;
    
    if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
        return 'Name must be a non-empty string.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email !== undefined && (typeof email !== 'string' || !emailRegex.test(email))) {
        return 'A valid email is required.';
    }
    if (course !== undefined && (typeof course !== 'string' || course.trim() === '')) {
        return 'Course must be a non-empty string.';
    }
    if (year !== undefined && (typeof year !== 'number' || year < 1 || year > 4)) {
        return 'Year must be a number between 1 and 4.';
    }
    
    return null; // No errors
};

module.exports = {
    validateStudentData,
    validatePartialStudentData
};
