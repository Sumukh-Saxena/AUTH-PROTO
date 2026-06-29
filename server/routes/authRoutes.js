const express = require('express');
const authRouter = express.Router();


const { register } = require('../controllers/authControllers');

authRouter.post('/register', register);

module.exports = authRouter;