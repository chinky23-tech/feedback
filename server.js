/*const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

const PORT = 4040;

const server = http.createServer((req, res) => {

  // ✅ Serve CSS files
  if (req.url.startsWith('/public/')) {
    const filePath = path.join(__dirname, req.url);
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('CSS file not found');
      }
      res.writeHead(200, { 'Content-Type': 'text/css' });
      res.end(data);
    });
    return;
  }

  // ✅ Serve the feedback form
  if (req.url === '/' && req.method === 'GET') {
    fs.readFile(path.join(__dirname, 'feedback.html'), (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Error loading feedback.html');
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  }

  // ✅ Handle form submission
  else if (req.url === '/submit' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk.toString()));

    req.on('end', () => {
      const formData = querystring.parse(body);
      const feedback = `
      Time: ${timestamp}
Name: ${formData.name}
Email: ${formData.email}
Message: ${formData.message}
-------------------------
`;

      // Append feedback to file
      fs.appendFile('feedback.txt', feedback, err => {
        if (err) {
          console.error(err);
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          return res.end('Error saving feedback');
        }

        // Send success response
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
          <html>
            <head>
              <title>Feedback Recorded</title>
              <style>
                body {
                  font-family: Arial, sans-serif;
                  text-align: center;
                  margin-top: 50px;
                }
                a {
                  text-decoration: none;
                  color: #007bff;
                }
                a:hover {
                  text-decoration: underline;
                }
              </style>
            </head>
            <body>
              <h2>Thank you, ${formData.name}! Your feedback has been recorded.</h2>
              <p><a href="/">Go back to form</a></p>
            </body>
          </html>
        `);
      });
    });
  }

  // ✅ Handle 404 Not Found
  else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h2>404 Not Found</h2>');
  }
});

// ✅ Start the server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

*/

const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

const PORT = 3030;

const server = http.createServer((req, res) => {
  // Serve static CSS files
  if (req.url.startsWith('/public/')) {
    const filePath = path.join(__dirname, req.url);
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('CSS file not found');
      }
      res.writeHead(200, { 'Content-Type': 'text/css' });
      res.end(data);
    });
    return;
  }

  // Serve feedback form
  if (req.url === '/' && req.method === 'GET') {
    fs.readFile(path.join(__dirname, 'feedback.html'), (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Error loading form');
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  } 

  // Handle form submission
  else if (req.url === '/submit' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk.toString()));
    req.on('end', () => {
      const formData = querystring.parse(body);

      // Simple validation
      if (!formData.name || !formData.email || !formData.message) {
        res.writeHead(400, { 'Content-Type': 'text/html' });
        return res.end('<h2>All fields are required!</h2>');
      }

      const timestamp = new Date().toLocaleString();
      const feedback = `
Time: ${timestamp}
Name: ${formData.name}
Email: ${formData.email}
Message: ${formData.message}
-------------------------
`;

      fs.appendFile('feedback.txt', feedback, err => {
        if (err) console.error(err);
      });

      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<h2>Thank you, ${formData.name}! Your feedback has been recorded.</h2>`);
    });
  } 

  // View all feedback
  else if (req.url === '/view' && req.method === 'GET') {
    fs.readFile('feedback.txt', 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Error reading feedback');
      }
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(data);
    });
  }

  // Handle invalid routes
  else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h2>404 Not Found</h2>');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
