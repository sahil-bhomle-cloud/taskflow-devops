const assert = require('assert');
const app = require('../server');

const server = app.listen(0, async () => {
  try {
    const port = server.address().port;
    const res = await fetch(`http://localhost:${port}/api/health`);
    const body = await res.json();
    assert.strictEqual(body.status, 'ok');
    console.log('Health test passed');
    server.close();
    process.exit(0);
  } catch (e) {
    console.error('Test failed:', e.message);
    process.exit(1);
  }
});
