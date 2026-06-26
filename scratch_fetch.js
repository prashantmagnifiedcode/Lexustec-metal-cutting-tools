const https = require('https');
const fs = require('fs');

https.get('https://trytechexim.com/', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('fetch_output.html', data);
    console.log('HTML saved to fetch_output.html');
  });
}).on('error', (err) => {
  console.error('Error:', err.message);
});
