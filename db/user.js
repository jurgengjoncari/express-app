const { connectToDatabase } = require('./db');

module.exports = {
  getAllUsers,
  createUser
};

async function getAllUsers() {
  const db = await connectToDatabase();
  return await db.collection('User').find({}).toArray();
}

async function createUser({username, email}) {
  const db = await connectToDatabase();
  const user = {
    username,
    email,
    added: new Date()
  };

  const result = await db.collection('User').insertOne(user);
  return result.insertedId; // Return the created user
}
