const Student = require('../models/studentModel');
const { sendResponse, sendError } = require('../utils/responseHandler');
const { validateStudentData, validatePartialStudentData } = require('../utils/validators');
const url = require('url');

const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (err) {
                reject(err);
            }
        });
        req.on('error', err => reject(err));
    });
};

const getStudents = async (req, res) => {
    try {
        const parsedUrl = url.parse(req.url, true);
        const query = parsedUrl.query;
        const students = await Student.findAll(query);
        sendResponse(res, 200, students);
    } catch (error) {
        sendError(res, 500, 'Internal Server Error');
    }
};

const getStudentById = async (req, res, id) => {
    try {
        const student = await Student.findById(id);
        if (!student) {
            return sendError(res, 404, 'Student not found');
        }
        sendResponse(res, 200, student);
    } catch (error) {
        sendError(res, 500, 'Internal Server Error');
    }
};

const createStudent = async (req, res) => {
    try {
        const body = await getRequestBody(req);
        const validationError = validateStudentData(body);
        
        if (validationError) {
            return sendError(res, 400, validationError);
        }
        
        const newStudent = await Student.create({
            name: body.name,
            email: body.email,
            course: body.course,
            year: body.year
        });
        sendResponse(res, 201, newStudent);
    } catch (error) {
        if (error instanceof SyntaxError) {
            return sendError(res, 400, 'Invalid JSON format in request body');
        }
        sendError(res, 500, 'Internal Server Error');
    }
};

const updateStudent = async (req, res, id) => {
    try {
        const student = await Student.findById(id);
        if (!student) {
            return sendError(res, 404, 'Student not found');
        }
        
        const body = await getRequestBody(req);
        
        const validationError = validatePartialStudentData(body);
        if (validationError) {
            return sendError(res, 400, validationError);
        }
        
        const updatedData = {
            name: body.name !== undefined ? body.name : student.name,
            email: body.email !== undefined ? body.email : student.email,
            course: body.course !== undefined ? body.course : student.course,
            year: body.year !== undefined ? body.year : student.year
        };
        
        const finalUpdatedStudent = await Student.update(id, updatedData);
        sendResponse(res, 200, finalUpdatedStudent);
    } catch (error) {
        if (error instanceof SyntaxError) {
            return sendError(res, 400, 'Invalid JSON format in request body');
        }
        sendError(res, 500, 'Internal Server Error');
    }
};

const deleteStudent = async (req, res, id) => {
    try {
        const student = await Student.findById(id);
        if (!student) {
            return sendError(res, 404, 'Student not found');
        }
        
        await Student.remove(id);
        sendResponse(res, 200, { message: `Student with id ${id} has been deleted successfully` });
    } catch (error) {
        sendError(res, 500, 'Internal Server Error');
    }
};

module.exports = {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
