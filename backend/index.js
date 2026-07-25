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
import path from 'path';
import { fileURLToPath } from 'url';

 dotenv.config();

//creat Express app
const app = express();
app.use(cors(
    {
        origin: ["localhost:3000", "http://localhost:5173"],
    }
));
// use morgan middleware for logging
app.use(helmet());
app.use(limiter)


app.use(morgan('combined'));

//choose a PORT
const PORT = process.env.PORT || 3000;



app.use(express.json());

app.use('/api/users', userRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin',adminRouter)
app.use('/api/upload',UploadRoutes)
app.use('/api/tasks',taskRoutes)

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
 app.get('/api/health',(req,res)=>{
    res.json("server is working...😊")
 })

// Isticmaal DNS public ah
dns.setServers([
  "8.8.8.8",
  "1.1.1.1"
]);



// Server fronted in Production
// console.log("MONGO_URI =", process.env.MONGO_URI);
console.log("NODE_ENV =", process.env.NODE_ENV);
console.log("MONGO_URI_DEV =", process.env.MONGO_URI_DEV);
console.log("MONGO_URI_PRO =", process.env.MONGO_URI_PRO);
if (process.env.NODE_ENV === "production") {

    const __dirname = path.dirname(fileURLToPath(import.meta.url));

    app.use(express.static(path.join(__dirname, '../frontend/dist')));

    // Serve the frontend app

    app.get(/.*/, (req, res) => {
        res.send(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'));
    })
}







//routers
// app.use('/users', userRouter);

//router middleware
app.use(logger);



//use middlewares
app.use(notFound);
app.use(errorHandler);







// CERATE MONGODB CONNECTION

mongoose.connect(process.env.NODE_ENV == "development"?process.env.MONGO_URI_DEV : process.env.MONGO_URI_PRO)

.then(()=>{
    console.log('✅MongoDB connected')

})
.catch((err)=>{
    console.log('❌MongoDB connection error:', err)
});
// console.log(process.env.MONGO_URI_PRO);
// console.log(process.env.MONGO_URI_DEV)
// console.log(process.env.NODE_ENV);


app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`)
})