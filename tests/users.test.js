const
  request = require('supertest'),
  {MongoMemoryServer} = require('mongodb-memory-server'),
  app = require('../app'),
  {connectToDatabase, closeDatabase} = require("../db/db");

beforeAll(async () =>  {
  global.mongod = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongod.getUri();
  await connectToDatabase();
});

afterAll(async () => {
  await closeDatabase();
  await mongod.stop();
});

test('Create user', async function () {
  const res = await request(app)
    .post('/users/new')
    .send({
      username: 'testuser',
      email: 'testuser@email.com'
    });

  expect(res.body.insertedId).toBeDefined(); // Check if the user was created
  // expect(res.statusCode).toBe(302); // Expect a redirect
})

test('Get users', async () => {
  const res = await request(app)
    .get('/users');

  expect(res.statusCode).toBe(200); // Expect a successful response
  expect(Array.isArray(res.body)).toBe(true); // Expect an array of users
  expect(res.body.length).toBeGreaterThan(0); // Expect at least one user
  expect(res.body[0]).toEqual('testuser'); // Check if the test user is in the list
});
