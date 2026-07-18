import User from "../models/users.js";
import {generateToken} from "../utils/generateToken.js"


//register user
export const register = async (req, res, next) => {
  const { name, email, password,role,profile } = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already in use' });

    const user = await User.create({ name, email, password, role,profile });
    const token = generateToken(user._id);
    res.status(201).json({ token });
  } catch (err) {
      console.log("ERROR HERE:", err);
    next(err);
  }
};

//login user

export const login = async(req,res,nex)=>{
   const {email,password,role}=req.body;
   try{
    const user=await User.findOne({email});
    if(!user || !(await user.comparePassword(password))){
      return res.status(401).json({message:'Invalid email or password'});
    } 

    const token=generateToken(user._id);
    res.json({token});
   }catch(err){
            console.log("ERROR HERE:", err);

    next(err);
   }
   
}

