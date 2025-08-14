const {MongoClient} = require('mongodb');

let db, client;

module.exports = {connectToDatabase, closeDatabase};

async function connectToDatabase() {
  if (db) return db

  const {MONGODB_URI} = process.env;
  client = new MongoClient(MONGODB_URI || 'mongodb://localhost:27017');

  await client.connect();
  db = client.db('top_users');
  return db;
}

async function closeDatabase() {
  if (client) {
    await client.close();
    db = null;
  }
}
