const request = require('supertest');
const app = require('./app');

test('GET /version returns version info', async () => {
  const response = await request(app).get('/version');
  expect(response.status).toBe(200);
  expect(response.body.version).toBe('1.0.0');
});