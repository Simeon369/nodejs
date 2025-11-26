const fs = require('fs');

// Create welcome.txt
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) throw err;
  console.log('welcome.txt created successfully!');
});

// Read from hello.txt (make sure hello.txt exists first)
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.log('Error reading hello.txt:', err.message);
    return;
  }
  console.log('Data from hello.txt:', data);
});