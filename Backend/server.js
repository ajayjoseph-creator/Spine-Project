import express from "express";
import connectDB from "./config/Db.js";
import dotenv from "dotenv";
import adminRoute from './Admin/routes/productRoutes.js'
import cors from 'cors'


const app = express();
dotenv.config()
app.use(cors())
app.use(express.json());
connectDB()
app.use('/api/admin',adminRoute)

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}` );
});
