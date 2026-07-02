import User from '../models/User.js';
import bcrypt from 'bcryptjs';

async function registerUser(req, res) {

    const { name, email, password } = req.body;

    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }
    
    //Create a new user
    const newUser = new User({
        name,
        email,
        password
    });

    // Hash the password before saving
    const salt = await bcrypt.genSalt(10);
    newUser.password = await bcrypt.hash(password, salt);

    try{

    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });

}

export { registerUser };