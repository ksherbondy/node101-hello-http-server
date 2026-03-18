// write your code here
const http = require('http');

const PORT = 8080;

const server = http.createServer((req, res) =>{
    console.log(`Request received for: ${req.url}`);
    res.setHeader('Content-Type', 'text/plain');
    res.statusCode = 200;
    res.end('Hello World');
});

server.listen(8080, () =>{
    console.log(`Server running on port: ${PORT}`);
});