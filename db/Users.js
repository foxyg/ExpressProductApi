require('dotenv').config();

const Users = [
    {
        username: "lolu",
        email: "lolu@test.com",
        password: process.env.HASHED_PASSWORD,
        role: "user"
    },
    {
        username: "femi",
        email: "femi@test.com",
        password: process.env.HASHED_PASSWORD,
        role: "admin"
    }
]

module.exports = Users;