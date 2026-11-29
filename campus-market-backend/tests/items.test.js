const request = require('supertest');

const app = require('../app');

const { clearDatabase, closeDatabase } = require('./dbHelper');

describe('CampusMarket RBAC & Listing Ownership Security Tests', () => {

  let buyerToken;
  let sellerOneToken;
  let sellerTwoToken;
  let createdItemId;

  beforeAll(async () => {
    await clearDatabase();

    await request(app).post('/api/auth/register').send({
      name: 'Test Buyer',
      email: 'buyer@student.cm',
      password: 'Password123',
      role: 'buyer'
    });
    const buyerLogin = await request(app).post('/api/auth/login').send({
      email: 'buyer@student.cm',
      password: 'Password123'
    });
    buyerToken = buyerLogin.body.token;

    await request(app).post('/api/auth/register').send({
      name: 'Seller One',
      email: 'seller1@student.cm',
      password: 'Password123',
      role: 'seller'
    });
    const sellerOneLogin = await request(app).post('/api/auth/login').send({
      email: 'seller1@student.cm',
      password: 'Password123'
    });
    sellerOneToken = sellerOneLogin.body.token;

    await request(app).post('/api/auth/register').send({
      name: 'Seller Two',
      email: 'seller2@student.cm',
      password: 'Password123',
      role: 'seller'
    });
    const sellerTwoLogin = await request(app).post('/api/auth/login').send({
      email: 'seller2@student.cm',
      password: 'Password123'
    });
    sellerTwoToken = sellerTwoLogin.body.token;
  });

  afterAll(async () => {
    await closeDatabase();
  });

  it('should reject unauthenticated requests to create items (401 Unauthorized)', async () => {
    const response = await request(app)
      .post('/api/items')
      .send({
        title: 'Unauthorized Book',
        price: 2500,
        category: 'Books'
      });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  it('should forbid users with "buyer" role from creating item listings (403 Forbidden)', async () => {
    const response = await request(app)
      .post('/api/items')
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({
        title: 'Buyer Illegal Listing',
        price: 5000,
        category: 'Electronics'
      });

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/forbidden/i);
  });

  it('should allow "seller" role to successfully create an item listing (201 Created)', async () => {
    const response = await request(app)
      .post('/api/items')
      .set('Authorization', `Bearer ${sellerOneToken}`)
      .send({
        title: 'Casio Calculator',
        price: 10000,
        category: 'Electronics'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty('id');

    createdItemId = response.body.data.id;
  });

  it('should prevent a seller from deleting another seller\'s item listing (403 Forbidden)', async () => {
    const response = await request(app)
      .delete(`/api/items/${createdItemId}`)
      .set('Authorization', `Bearer ${sellerTwoToken}`);

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/you can only delete your own listings/i);
  });

  it('should allow the listing owner to successfully delete their item (200 OK)', async () => {
    const response = await request(app)
      .delete(`/api/items/${createdItemId}`)
      .set('Authorization', `Bearer ${sellerOneToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toMatch(/deleted successfully/i);
  });
});
