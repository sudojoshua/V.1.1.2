// Simple test for signup endpoint
const http = require('http');

const testData = {
  username: 'testuser' + Date.now(),
  password: 'testpassword123'
};

console.log('\nTesting Signup Endpoint...\n');
console.log('URL: http://localhost:3000/api/signup');
console.log('Data:', testData);
console.log('\nSending request...\n');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/signup',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(JSON.stringify(testData))
  }
};

const req = http.request(options, (res) => {
  let data = '';
  
  console.log(`Status: ${res.statusCode}`);
  console.log('Headers:', res.headers);
  console.log('');
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:');
    try {
      const parsed = JSON.parse(data);
      console.log(JSON.stringify(parsed, null, 2));
    } catch (e) {
      console.log(data);
    }
    process.exit(0);
  });
});

req.on('error', (err) => {
  console.error('Request error:', err.message);
  process.exit(1);
});

req.write(JSON.stringify(testData));
req.end();
