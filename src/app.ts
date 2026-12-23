
import express from "express";
import cors from "cors";
import authRouter from "./modules/auth/auth.routes";
import bookRouter from "./modules/books/book.route";
import globalErrorHandler from "./middleware/globalErrorHandler";
// const express = require('express')
const app = express();
// var cors = require('cors')
app.use(cors({ origin:"http://localhost:4000"}));// nothing can access this site 
app.use(express.json());
app.use(express.urlencoded({extended:true}));// allow file upload urls 


app.get("/",(req,res)=>{

    res.send("hello");
})
app.use("/api/auth",authRouter);
app.use("/api/book",bookRouter)

app.use(globalErrorHandler);
export default app;
