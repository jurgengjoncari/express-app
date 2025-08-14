const express = require('express'),
  router = express.Router(),
  {getAllUsers, createUser} = require('../db/user');

router.get('/', async function (req, res, next) {
  const users = await getAllUsers();
  const usernames = users.map(user => user.username);
  res.send(usernames);
});

router.get('/new', function(req, res, next) {
  res.render('form', {title: "New User Form"});
});

router.post('/new', async function (req, res, next) {
  const {username, email} = req.body,
    user = {
      username,
      email
    };

  const insertedId = await createUser(user);
  console.log(insertedId);
  res.json({insertedId});
  // res.redirect('/users');
});

module.exports = router;
