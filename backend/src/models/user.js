const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
    userName:{
        type:String,
        requied:true,
    },
    email:{
        type:String,
        requird:true,
    },
    password:{
        type:String,
        required:true,
    }

});
module.exports=mongoose.model("User",userSchema);