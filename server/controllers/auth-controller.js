const User=require("../models/user_model");
 const bcrypt=require("bcrypt");
 const jwt=require("jsonwebtoken");
const home= async(req, res)=>{
   try{ res.status(200).send("Welcome to the home page");}
   catch(err){
       console.log(err);
   }
};
const register= async(req, res)=>{
    try{
        console.log(req.body);
        const {username, email, phone, password}=req.body;
         const UserExist=await User.findOne({email});
         if(UserExist){
            return res.status(400).json("User already exist");
         }
       const userCreated=await User.create({username, email, phone, password});
        res.status(200).json({msg:"Registration Successfully", 
            token:await userCreated.generateToken(),
            userId: userCreated._id.toString()
            });
    }
    catch(err){
        console.log(err);
        res.status(500).json("internal server error");
    }
};
  const login= async(req, res, next)=>{
      try{
            const {email, password}=req.body;
            const UserExist=await User.findOne({email});
            if(!UserExist){
                return res.status(400).json("Invalid Credientials");
            }
            //const passwordValid=await bcrypt.compare(password, UserExist.password);
            const passwordValid=await UserExist.comparePassword(password);
             if (!passwordValid) {
                  return res.status(400).json("Invalid credentials");
              }
            res.status(200).json({msg:"Login Successfully",
                token:await UserExist.generateToken(),
                userId: UserExist._id.toString()
            });
      }
      catch(err){
          // res.status(500).json("internal server error");
          next(err);
      }
    
  };

const user = async (req, res) => {
  try {
    return res.status(200).json({ userData: req.user });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "internal server error" });
  }
};

module.exports={home, register, login, user};