async function register(req, res) {

    const { name, email, password } = req.body;

    console.log(req.body);

    res.status(201).json({
        success: true,
        name,
        email,
        password
    });

}

module.exports = {
    register
};