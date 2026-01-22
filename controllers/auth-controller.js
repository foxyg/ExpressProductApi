const User = require('../models/User')
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const registerUser = async(req, res) => {
    try {
        const {username, email, password, role} = req.body;

        //check if that user already exists in the database
        const checkExistingUser = await User.findOne({$or: [{username}, {email}]})
        if(checkExistingUser){
            res.status(400).json({
                success: false,
                message: "User already exists"
            })
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //create a new user and save in the database
        const createdUser = new User({
            username,
            email,
            password : hashedPassword,
            role: role || 'user'
        })

        await createdUser.save();

        if(createdUser){
            res.status(201).json({
                success: true,
                message: 'User registered successfully'
            })
        }else{
            res.status(400).json({
                success: false,
                message: 'Unable to register user. Please try again'
            })
        }

    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
}

const loginUser = async(req,res) => {
    try{
        const {username, password} = req.body;

        //find if the current user exists in the DB
        const user = await User.findOne({username});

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

module.exports = {loginUser, registerUser};