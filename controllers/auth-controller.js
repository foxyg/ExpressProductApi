const User = require('../db/Users')
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');


const loginUser = async(req,res) => {
    try{
        const {username, password} = req.body;

        //find if the current user exists in the DB
        const user = await User.find((e) => e.username === username);

        if(!user){
            return res.status(400).json({
                success:false,
                message: 'Invalid credentials!'
            })
        }

        //if the password is correct 
        const isPasswordMatch = await bcrypt.compare(password, user.password)

        if(!isPasswordMatch){
            return res.status(400).json({
                success:false,
                message: 'User does not exist!'
            })
        }

        //create user token
        const accessToken = jwt.sign({
            userId: user._id,
            username: user.username,
            role: user.role
        }, 
        process.env.JWT_SECRET_KEY, {
            expiresIn: '30m'
        })

        res.status(200).json({
            success: true,
            message: 'Logged in successfully',
            accessToken
        })

    }catch(e){
        console.log(e)
        res.status(500).json({
            success: false,
            message: 'Some error occurred! Please try again'
        })
    }   
}

module.exports = loginUser;