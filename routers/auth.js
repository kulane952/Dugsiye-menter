
import express  from 'express';
import { login, register } from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validateZod.js';
import { createUserSchema } from '../schemas/userSchema.js';


const router = express.Router();

router.post('/register', validate(createUserSchema) ,register)
router.post('/login',login)

router.get('/profile',protect,(req,res)=>{
    // res.json(req.user);
    res.json("proticted route accessed successfully");

})



export default router;