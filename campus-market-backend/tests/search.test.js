const request = require('supertest');

const app = require('../app');

const { clearDatabase, closeDatabase } = require('./dbHelper');

describe('CampusMarket Search, Filtering, & Pagination Tests', () => {
  let sellerToken;

  beforeAll(async () => {
    await clearDatabase();

    await request(app).post('/api/auth/register').send({
      name: 'Market Seller',
      email: 'seller@student.cm',
      password: 'Password123',
      role: 'seller'
    });
    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'seller@student.cm',
      password: 'Password123'
    });
    sellerToken = loginRes.body.token;

    const itemsToCreate = [
      { title: 'Calculatrice Scientifique Casio', price: 12000, category: 'Electronics' },
      { title: 'Livre de Mathematiques Avancees', price: 4500, category: 'Books' },
      { title: 'Cle USB 64GB Kingston', price: 6000, category: 'Electronics' },
      { title: 'Manuel de Programmation C++', price: 7500, category: 'Books' }
    ];
    for(const item of itemsToCreate) {
      await request(app)
        .post('/api/items')
        .set('Authorization', `Bearer ${sellerToken}`)
        .send(item);
    }
  });

  afterAll(async () => {
    await closeDatabase();
  });

  it('should retrieve all item listings successfully without authentication (200 OK)', async () => {
    const response = await request(app).get('/api/items');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(4);
  });

  it('should filter items correctly using a keyword search query parameter', async () => {
    const response = await request(app).get('/api/items?search=Casio');

    expect(response.status).toBe(200);
    expect(response.body.count).toBe(1);
    expect(response.body.data[0].title).toMatch(/Casio/i);
  });

  it('should filter items correctly by category', async () => {
    const response = await request(app).get('/api/items?category=Books');

    expect(response.status).toBe(200);
    expect(response.body.count).toBe(2);
    expect(response.body.data[0].category).toBe('Books');
    expect(response.body.data[1].category).toBe('Books');
  });

  it('should filter items within a specific price range', async () => {

    const response = await request(app).get('/api/items?minPrice=5000&maxPrice=8000');
    expect(response.status).toBe(200);
    expect(response.body.count).toBe(2);
  });

  it('should respect pagination limits and offsets', async () => {

    const response = await request(app).get('/api/items?limit=2&page=1');
    expect(response.status).toBe(200);
    expect(response.body.count).toBe(2);
  });
});
