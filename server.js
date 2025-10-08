const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    // Serve the feedback form
    fs.readFile(path.join(__dirname, 'feedback.html'), (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  } 
  else if (req.url === '/submit' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk.toString()));
    req.on('end', () => {
      const formData = querystring.parse(body);
      const feedback = `
Name: ${formData.name}
Email: ${formData.email}
Message: ${formData.message}
-------------------------
`;
      fs.appendFile('feedback.txt', feedback, err => {
        if (err) console.error(err);
      });
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(`<h2>Thank you, ${formData.name}! Your feedback has been recorded.</h2>`);
    });
  } 
  else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h2>404 Not Found</h2>');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
