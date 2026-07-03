import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

async function loginUser(req, res) {
    const { email, password } = req.body;

    try {
        //find the user by email
        const userfindmail = await User.findOne({ email });
        if (!userfindmail) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const comparePassword = await bcrypt.compare(password, userfindmail.password);
        if (!comparePassword) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Generate a JWT token
        const token = jwt.sign(
            { userId: userfindmail._id, email: userfindmail.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.status(200).json({ 
            message: 'Login successful',
            token });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
}

export default loginUser;