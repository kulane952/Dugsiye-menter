import express  from 'express';
import { getUsers, getUserInfo, createUser, updateUser, deleteUser, } from '../controllers/users.js';
const router = express.Router();


router.get('/', getUsers);
router.post('/create', createUser);
router.get('/:id', getUserInfo);
router.put('/Update/:id', updateUser);
router.delete('/delete/:id',deleteUser);

//real create operation
// router.post('/register', register );


//export the router
export default router;