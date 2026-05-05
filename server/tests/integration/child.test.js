const request = require('supertest');
const { createApp } = require('../../src/app');
const prisma = require('../../src/config/database');

const app = createApp();

const parentData = {
  name: 'Child Test Parent',
  email: `child.test.${Date.now()}@example.com`,
  password: 'TestPass123',
};

let accessToken;
let parentId;
let childId;

beforeAll(async () => {
  await prisma.$connect();
  const res = await request(app)
    .post('/api/v1/auth/register')
    .send(parentData);
  accessToken = res.body.data.accessToken;
  parentId = res.body.data.user.id;
});

afterAll(async () => {
  await prisma.user.deleteMany({ where: { email: parentData.email } });
  await prisma.$disconnect();
});

describe('Child CRUD', () => {
  it('creates a child profile', async () => {
    const res = await request(app)
      .post('/api/v1/children')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ name: 'Alice', age: 5, avatar: 'owl' })
      .expect(201);

    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Alice');
    expect(res.body.data.age).toBe(5);
    childId = res.body.data.id;
  });

  it('returns 422 for age out of range', async () => {
    const res = await request(app)
      .post('/api/v1/children')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ name: 'Bob', age: 10 })
      .expect(422);

    expect(res.body.details).toHaveProperty('age');
  });

  it('gets child by ID', async () => {
    const res = await request(app)
      .get(`/api/v1/children/${childId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(res.body.data.id).toBe(childId);
    expect(res.body.data.name).toBe('Alice');
  });

  it('returns 404 for non-existent child', async () => {
    await request(app)
      .get('/api/v1/children/00000000-0000-0000-0000-000000000000')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(404);
  });

  it('updates child profile', async () => {
    const res = await request(app)
      .put(`/api/v1/children/${childId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ name: 'Alice Updated', age: 6 })
      .expect(200);

    expect(res.body.data.name).toBe('Alice Updated');
  });

  it('gets child badges (empty initially)', async () => {
    const res = await request(app)
      .get(`/api/v1/children/${childId}/badges`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(Array.isArray(res.body.data.earned)).toBe(true);
    expect(Array.isArray(res.body.data.locked)).toBe(true);
  });

  it('gets child progress', async () => {
    const res = await request(app)
      .get(`/api/v1/children/${childId}/progress`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(res.body.data.child.id).toBe(childId);
    expect(res.body.data.overallProgress).toBeDefined();
  });

  it('deletes a child', async () => {
    await request(app)
      .delete(`/api/v1/children/${childId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(204);
  });

  it('returns 404 after delete', async () => {
    await request(app)
      .get(`/api/v1/children/${childId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(404);
  });
});
