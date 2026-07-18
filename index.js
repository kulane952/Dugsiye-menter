//Load Express
import express from 'express';
import userRouter  from './routers/users.js';
import authRouter from './routers/auth.js'
import adminRouter from './routers/admin.js'
import UploadRoutes from './routers/upload.js'
import taskRoutes from './routers/tasks.js'

//////
import cors  from 'cors';
import morgan  from 'morgan';
import mongoose  from 'mongoose';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import dns from "dns";

///////////////
import dotenv  from 'dotenv';
import { logger } from './middlewares/logger.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { limiter } from './middlewares/rateLimiter.js';
import { swaggerSpec } from './utils/swagger.js';

 dotenv.config();

//creat Express app
const app = express();
app.use(cors(
    {
        origin: ["localhost:3000", "http://localhost:5000"],
    }
));
// use morgan middleware for logging
app.use(helmet());
app.use(limiter)


app.use(morgan('combined'));

//choose a PORT
const PORT = process.env.PORT || 3000;



app.use(express.json());



// Isticmaal DNS public ah
dns.setServers([
  "8.8.8.8",
  "1.1.1.1"
]);

// CERATE MONGODB CONNECTION

mongoose.connect(process.env.NODE_ENV == "devlopment"?process.env.MONGO_URI_DEV : process.env.MONGO_URI_PRO)
.then(()=>{
    console.log('✅MongoDB connected')

})
.catch((err)=>{
    console.log('❌MongoDB connection error:', err)
});
// console.log(process.env.MONGO_URI_PRO);






//routers
// app.use('/users', userRouter);

//router middleware
app.use(logger);

app.use('/users', userRouter);
app.use('/auth', authRouter);
app.use('/admin',adminRouter)
app.use('/upload',UploadRoutes)
app.use('/tasks',taskRoutes)
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


//use middlewares
app.use(notFound);
app.use(errorHandler);









app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`)
})