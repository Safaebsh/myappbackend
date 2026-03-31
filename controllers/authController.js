
const asynchandler = require("express-async-handler");
const bcrypt =require("bcryptjs");

const { 
    User ,
     validateLoginUser,
      validateRegisterUser 
    } = require("../models/User");


/**
 * @desc Register New User
 * @route /api/auth/register
 * @method POST
 * @access public
 */

module.exports.register =asynchandler(async (req, res) => {

const { error } = validateRegisterUser(req.body);

if(error){
    return res.status(400).json({message: error.details[0].message});
}

let user = await User.findOne({ email: req.body.email });

if(user){
    return res.status(400).json({message :"this user already registered"});
}
//cacher mot de passe 
const salt = await bcrypt.genSalt(10);
req.body.password = await bcrypt.hash(req.body.password, salt);

user = new User({
    email: req.body.email,
    username: req.body.username,
    password: req.body.password,
});
console.log(user);

const result = await user.save();
const token = user.generateToken();

const { password, ...other } = result._doc;
res.status(201).json({ ...other, token });
});



/**
 * @desc Login User
 * @route /api/auth/Login
 * @method POST
 * @access public
 */

module.exports.login= asynchandler(async (req, res) => {
const { error } = validateLoginUser(req.body);

if(error){
    return res.status(400).json({message: error.details[0].message});
}


let user = await User.findOne({ email: req.body.email });
if(!user){
    return res.status(400).json({message :"invalid email or password"});
}

//verifier  mot de passe 
const isPasswordMatch = await bcrypt.compare(req.body.password,user.password);
if(!isPasswordMatch){
    return res.status(400).json({message :"invalid email or password "});
}

const token = user.generateToken();
const { password, ...other } = user._doc;
res.status(200).json({ ...other, token });
});

