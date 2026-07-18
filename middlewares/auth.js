import jwt from 'jsonwebtoken'
import User from '../models/users.js'

export const protect= async(req,res, next)=>{
    const token=req.headers.authorization?.split(' ')[1];
    console.log('give me error',token)
    if(!token) return res.status(401).json({message:'No token provided'});

    try{
        const decoded=jwt.verify(token, process.env.JWT_SECRET);

        req.user=await User.findById(decoded.id).select('-password');
        console.log('decoded',decoded)
        console.log('user',req.user)
        next();

    }catch(err){
        console.error('Token verification error:', err);
        res.status(401).json({message:'Invalid or expired token'})
    }
}

