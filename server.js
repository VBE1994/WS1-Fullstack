const http = require("http");

http.createServer(function (request, response) {
    response.writeHead(200, {'Content-Type': 'text/html'});
    response.end(`<h1>My First Node.js Server</h1>`);
}).listen(8081);

console.log('Server is running at http://127.0.0.1:8081/');
