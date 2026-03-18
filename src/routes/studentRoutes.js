const url = require('url');
const { getStudents, getStudentById, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');
const { sendError } = require('../utils/responseHandler');

const studentRoutes = (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const method = req.method;

    // Pattern to match /students/{id}
    const idMatch = path.match(/^\/students\/([a-zA-Z0-9-]+)$/);

    if (path === '/students' && method === 'GET') {
        getStudents(req, res);
    } else if (path === '/students' && method === 'POST') {
        createStudent(req, res);
    } else if (idMatch && method === 'GET') {
        const id = idMatch[1];
        getStudentById(req, res, id);
    } else if (idMatch && method === 'PUT') {
        const id = idMatch[1];
        updateStudent(req, res, id);
    } else if (idMatch && method === 'DELETE') {
        const id = idMatch[1];
        deleteStudent(req, res, id);
    } else if (path.startsWith('/students')) {
        sendError(res, 405, `Method ${method} not allowed on ${path}`);
    } else {
        // Unhandled route
        sendError(res, 404, 'Not Found');
    }
};

module.exports = studentRoutes;
