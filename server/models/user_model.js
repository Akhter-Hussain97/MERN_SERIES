const mongoose=require("mongoose");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const UserScheme=mongoose.Schema({
    username:{
        type : String,
        required:true
    },
    email:{
        type : String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    }, 
    phone:{
        type : String,
        required:true
    },
    password:{
        type : String,
        required:true
    },
    isadmin:{
        type : Boolean,
        default:false
    }
});

UserScheme.pre("save", async function(next){
  const user= this;
  if(!user.isModified("password")){
    return next(); //skip this process
  }
  try{
  const genSalt=await bcrypt.genSalt(10);
  const hash_password=await bcrypt.hash(user.password, genSalt);
  user.password=hash_password;
  }
  catch(err){
    next(err);
  }
});

// json web token
UserScheme.methods.generateToken= async function(){
    // errors are thrown so register/login return an error instead of a 200 with no token
    return jwt.sign(
        {
            userId:this._id.toString(),
            email:this.email,
            isadmin:this.isadmin
        },
        process.env.SECRET_KEY,
        { expiresIn:"15d" }
    );
};
   UserScheme.methods.comparePassword=async function(password){
      return await bcrypt.compare(password, this.password);
   }

const User=mongoose.model("User",UserScheme);
module.exports=User;