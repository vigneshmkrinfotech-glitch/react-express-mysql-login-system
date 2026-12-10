
const db = require('../config/db');
const bcrypt = require('bcrypt');

const registerUser = async (req, res) => {

    try {
        const {
            fullname,
            email,
            username,
            phone,
            password
        } = req.body;

        if (!fullname || !email || !username || !phone || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users
            (fullname, email, username, phone, password)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [fullname, email, username, phone, hashedPassword],
            (err, result) => {

                if (err) {
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(409).json({
                            message: "Email or username already exists"
                        });
                    }

                    return res.status(500).json({
                        message: "Database error"
                    });
                }

                res.status(201).json({
                    message: "Registration successful!",
                    userId: result.insertId
                });
            }
        );

    } catch (error) {
        res.status(500).json({
            message: "Registration failed"
        });
    }
};

module.exports = registerUser;

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password are required"
            });
        }

        const sql = "SELECT * FROM users WHERE username = ?";

        db.execute(sql, [username], async (err, result) => {

    if (err) {
        console.log("Login Database Error:", err);
        return res.status(500).json({
            message: "Database error"
        });
    }

    console.log("Matching users:", result.length);

    if (result.length === 0) {
        return res.status(401).json({
            message: "Invalid username or password"
        });
    }

    const user = result[0];

    try {
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        console.log("Password match:", isMatch);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user.id,
                fullname: user.fullname,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.log("Bcrypt Error:", error);
        return res.status(500).json({
            message: "Login failed"
        });
    }
});
        

    } catch (error) {
        res.status(500).json({
            message: "Login failed"
        });
    }
};

module.exports = { registerUser, loginUser };
