const express = require('express');
const app = express();
app.use(express.json());
const PORT = 5000;

app.get('/', (req, res) => {
    res.send('Hello, World!');
})

const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});