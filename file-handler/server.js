const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'GET') {
    // Simple upload form
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <form action="/" method="POST" enctype="multipart/form-data">
        <input type="file" name="myFile" />
        <input type="text" name="username" placeholder="Your name" />
        <button type="submit">Upload</button>
      </form>
    `);
  } else if (req.method === 'POST') {
    const boundary = req.headers['content-type'].split('boundary=')[1];
    let data = '';
    req.setEncoding('binary'); // binary encoding to handle file data

    req.on('data', chunk => {
      data += chunk;
    });

    req.on('end', () => {
      // Split the request body by boundary
      const parts = data.split(`--${boundary}`);
      
      parts.forEach(part => {
        // Only process if it has filename
        if (part.includes('filename="')) {
          const matchFilename = part.match(/filename="(.+)"/);
          const matchData = part.split('\r\n\r\n')[1]; // content after headers
          if (matchFilename && matchData) {
            const filename = path.basename(matchFilename[1]);
            const content = matchData.slice(0, -2); // remove trailing \r\n
            fs.writeFileSync(`uploads/${filename}`, content, 'binary');
            console.log(`Saved file: ${filename}`);
          }
        }
      });

      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('File uploaded successfully!');
    });
  }
});

if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
