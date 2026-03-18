const http = require('http');
const studentRoutes = require('./src/routes/studentRoutes');
const { sendError } = require('./src/utils/responseHandler');

const PORT = 3000;

const server = http.createServer((req, res) => {
    // Basic CORS handling
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (req.url.startsWith('/students')) {
        studentRoutes(req, res);
    } else {
        // Only return 404 for non-/students routes
        sendError(res, 404, 'Not Found');
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
