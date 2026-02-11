import express from 'express';
import userRouter from './routes/users.routes.js'

const app=express();

app.use(express.json());
app.use('/user',userRouter)


const PORT=3000;
app.listen(PORT,()=>{console.log('Server running in port =',PORT)})