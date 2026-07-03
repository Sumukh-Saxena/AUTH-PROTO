import express from 'express';
import registerUser from '../controllers/authControllers.js';
import loginUser from '../controllers/loginControllers.js';
import authMiddleware from '../middleware/authMiddleware.js';
const authRouter = express.Router();


authRouter.post('/register', (req, res, next) => {
  console.log("Reached register user");
  next();
}, registerUser);

authRouter.post('/login', loginUser);

authRouter.get('/profile', authMiddleware, (req, res) => {
    res.json({
        message: 'Protected route',
        user: req.user
    });
});

export default authRouter;