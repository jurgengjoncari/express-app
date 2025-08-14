const {Router} = require('express');

const contactRouter = Router();

contactRouter.get('/', (req, res) => {
  res.send("Contact Us");
});

contactRouter.post('/', (req, res) => {
  const {name, email, message} = req.body;
  // Here you would typically handle the contact form submission,
  // e.g., save to a database or send an email.
  res.send(`Thank you for contacting us, ${name}. We will get back to you at ${email}.`);
});

module.exports = contactRouter;
