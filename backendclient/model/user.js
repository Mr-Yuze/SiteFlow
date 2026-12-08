const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    id:{
        require:true,
        trim:true,
        type:String,
        minlength:[3,"required more than 3 char"]
    },
    email:{
        type:String,
        require:true,
        trim:true,
        unique:true,
        minlength:[3,"more than 3"]

    },
    password:{
        type:String,
        require:true,
        minlength:[8,"more than 8"]
    },
    role:{
        type: String,
        default : "user"
    },
    profilePhotoKey:{
        type: String,
        default: null
    }
});

module.exports = mongoose.model("User",userSchema)