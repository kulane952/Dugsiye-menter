import express  from 'express';
import { getUsers, getUserInfo, createUser, updateUser, deleteUser, } from '../controllers/users.js';
import { protect } from '../middlewares/auth.js';
import upload from '../middlewares/upload.js';
const router = express.Router();


router.get('/', getUsers);
router.post('/create', createUser);
router.get('/:id', getUserInfo);
router.put('/Update/:id', updateUser);
router.delete('/delete/:id',deleteUser);
// router.post(
//     "/upload",
//     protect,
//     upload.single("profileImage"),
//     uploadProfile
// );

//real create operation
// router.post('/register', register );


//export the router
export default router;