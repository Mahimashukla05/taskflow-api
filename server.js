
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import taskRoutes from './src/routes/taskRoutes.js';
import { errorHandler } from './src/middleware/errorHandler.js';

dotenv.config();
const app=express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/api',rateLimit({windowMs:15*60*1000,max:100}));

app.get('/',(req,res)=>res.json({name:'TaskFlow API',status:'running'}));
app.use('/api/v1/tasks',taskRoutes);
app.use(errorHandler);

const PORT=process.env.PORT||5000;
app.listen(PORT,()=>console.log(`Server running on ${PORT}`));
