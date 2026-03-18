const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dataFilePath = path.join(__dirname, '../../data/students.json');

// Helper to read data
const readData = () => {
    return new Promise((resolve, reject) => {
        fs.readFile(dataFilePath, 'utf8', (err, data) => {
            if (err) {
                if (err.code === 'ENOENT') {
                    resolve([]);
                } else {
                    reject(err);
                }
            } else {
                try {
                    resolve(JSON.parse(data || '[]'));
                } catch (parseErr) {
                    reject(parseErr);
                }
            }
        });
    });
};

// Helper to write data
const writeData = (data) => {
    return new Promise((resolve, reject) => {
        fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), 'utf8', (err) => {
            if (err) {
                reject(err);
            } else {
                resolve();
            }
        });
    });
};

const findAll = async (query = {}) => {
    let students = await readData();
    
    // Filtering by year
    if (query.year) {
        const year = parseInt(query.year, 10);
        students = students.filter(s => s.year === year);
    }
    
    // Pagination
    if (query.page && query.limit) {
        const page = parseInt(query.page, 10) || 1;
        const limit = parseInt(query.limit, 10) || 5;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        students = students.slice(startIndex, endIndex);
    }
    
    return students;
};

const findById = async (id) => {
    const students = await readData();
    return students.find(s => s.id === id);
};

const create = async (studentData) => {
    const students = await readData();
    const newStudent = {
        id: crypto.randomUUID(),
        ...studentData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    students.push(newStudent);
    await writeData(students);
    return newStudent;
};

const update = async (id, updatedData) => {
    const students = await readData();
    const index = students.findIndex(s => s.id === id);
    if (index === -1) return null;
    
    const studentToUpdate = students[index];
    const newUpdatedStudent = {
        ...studentToUpdate,
        ...updatedData,
        id, // Prevent ID override
        createdAt: studentToUpdate.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    students[index] = newUpdatedStudent;
    await writeData(students);
    return newUpdatedStudent;
};

const remove = async (id) => {
    const students = await readData();
    const index = students.findIndex(s => s.id === id);
    if (index === -1) return false;
    
    students.splice(index, 1);
    await writeData(students);
    return true;
};

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};
