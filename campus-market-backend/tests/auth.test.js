const request = require('supertest');

const app = require('../app');

const { clearDatabase, closeDatabase } = require('./dbHelper');

describe('CampusMarket Authentication & Security Tests', () => {

  beforeAll(async () => {
    await clearDatabase();
  });

  afterAll(async () => {
    await closeDatabase();
  });

  it('should successfully register a new user (buyer or seller)', async () => {

    const response = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Alice Test',
        email: 'alice.test@student.cm',
        password: 'SecurePassword123',
        role: 'seller'
      });

    expect(response.status).toBe(201);

    expect(response.body.success).toBe(true);

    expect(response.body.data).toHaveProperty('id');
    expect(response.body.data.email).toBe('alice.test@student.cm');
    expect(response.body.data.role).toBe('seller');
  });

  it('should reject registration with an already existing email (400 Bad Request)', async () => {

    const response = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Alice Duplicate',
        email: 'alice.test@student.cm',
        password: 'AnotherPassword123',
        role: 'buyer'
      });

    expect(response.status).toBe(400);

    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/already registered/i);
  });

  it('should authenticate registered user and return a JWT token (200 OK)', async () => {

    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'alice.test@student.cm',
        password: 'SecurePassword123'
      });

    expect(response.status).toBe(200);

    expect(response.body.success).toBe(true);
    expect(response.body).toHaveProperty('token');
    expect(typeof response.body.token).toBe('string');
  });

  it('should reject login with incorrect password (401 Unauthorized)', async () => {

    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'alice.test@student.cm',
        password: 'WrongPassword'
      });

    expect(response.status).toBe(401);

    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/invalid email or password/i);
  });
});
