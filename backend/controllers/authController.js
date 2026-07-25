import User from "../models/users.js";
import {generateToken} from "../utils/generateToken.js"


//register user
export const register = async (req, res, next) => {
  const { name, email, password,role,profileImage} = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already in use' });

    const user = await User.create({ name, email, password, role,profileImage });
    const token = generateToken(user._id);
    res.status(201).json({ token });
  } catch (err) {
      console.log("ERROR HERE:", err);
    next(err);
  }
};

//login user

export const login = async(req,res,next)=>{
   const {email,password}=req.body;

   try{

    const user = await User.findOne({email});

    if(!user || !(await user.comparePassword(password))){
      return res.status(401).json({
        message:'Invalid email or password'
      });
    }

    const token = generateToken(user._id);

    res.json({
        token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role,
            profileImage :user.profileImage 
        }
    });

   }catch(err){
        console.log("ERROR HERE:", err);
        next(err);
   }
   const user = await User.findOne({email});
   if(!user.isActive){
    return res.status(403).json({
        message:"Your account has been blocked"
    });
}

   
}

// export const login = async(req,res,next)=>{

//    const {email,password}=req.body;

//    try{

//     const user = await User.findOne({email})
//     .select("-password");


//     if(!user || !(await user.comparePassword(password))){
//       return res.status(401).json({
//         message:'Invalid email or password'
//       });
//     }


//     if(!user.isActive){
//         return res.status(403).json({
//             message:"Your account has been blocked"
//         });
//     }


//     const token = generateToken(user._id);


//     res.json({
//         token,
//         user
//     });


//    }catch(err){

//     next(err);

//    }

// }

