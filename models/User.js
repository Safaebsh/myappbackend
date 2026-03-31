const mongoose =require("mongoose");
const Joi = require('joi');
const jwt =require("jsonwebtoken");
const passwordComlexity = require("joi-password-complexity");


//User Schema

const UserSchema = new mongoose.Schema({
    email : {
        type : String,
        required : true,
        trim : true,
        minlength:3,
        maxlength:200,
        unique:true,
    },
    username : {
        type : String,
        required : true,
        trim : true,
        minlength:3,
        maxlength:200,
       
    },
       password : {
        type : String,
        required : true,
        trim : true,
        minlength:3,       
    },
    isAdmin :{
        type: Boolean,
        default : false ,
    },
},
{
    timestamps : true
});


//generate token 

UserSchema.methods.generateToken = function(){
return jwt.sign({id:this._id, isAdmin : this.isAdmin},process.env.JWT_SECRET_KEY);
};

//User Model 
const User = mongoose.model("User",UserSchema);


//Validate Register User 

function validateRegisterUser(obj){
    const schema = Joi.object({
        email: Joi.string().trim().min(3).max(200).email().required(),
        username: Joi.string().trim().min(3).max(200).required(),
        password: passwordComlexity().required(),
    });

    return schema.validate(obj);
}

//Validate Login User 

function validateLoginUser(obj){
    const schema = Joi.object({
    email: Joi.string().trim().min(3).max(200).email().required(),
    password: Joi.string().trim().min(3).required()
});
    return schema.validate(obj);
}


//Validate Change password 

function validateChangePassword(obj){
    const schema = Joi.object({
    password: Joi.string().trim().min(3).required()
});
    return schema.validate(obj);
}


//Validate Update User 

function validateUpdateUser(obj){
    const schema = Joi.object({
    email: Joi.string().trim().min(3).max(200).email(),
    username: Joi.string().trim().min(3).max(200),
    password: Joi.string().trim().min(3),
  });
    return schema.validate(obj);
}

module.exports= {
    User,
    validateLoginUser,
    validateRegisterUser,
    validateUpdateUser,
    validateChangePassword,
}