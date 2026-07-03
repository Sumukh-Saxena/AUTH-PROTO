import express from 'express';
import registerUser from '../controllers/authControllers.js';
import loginUser from '../controllers/loginControllers.js';
const authRouter = express.Router();


authRouter.post('/register', (req, res, next) => {
  console.log("Reached register user");
  next();
}, registerUser);

authRouter.post('/login', (req, res) => {
  // Handle login logic here
  res.send('Login route');
});

export default authRouter;