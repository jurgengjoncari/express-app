const {Router} = require('express');

const aboutRouter = Router();

aboutRouter.get('/', (req, res) => {
  res.send("About Us");
});

module.exports = aboutRouter;
