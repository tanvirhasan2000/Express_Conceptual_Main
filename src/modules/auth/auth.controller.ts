import { RequestHandler } from "express";
import { pool } from "../../config/db";
import { passwordHelpers } from "../../utils/passwordHelpers";
import {authService} from "./auth.service";

export const register: RequestHandler = async (req, res) => {
    try {
        const result =await authService.authRegister(req.body);
        delete result.rows[0].password;
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result.rows[0],
        });
    } catch (error: unknown) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to register user",
        });
    }
};

const login:RequestHandler=async(req,res,next)=>{
    try {
        const {email,password}= req.body;
        const {user,token}=await authService.login(email,password);
        res.send({
            message:"User logged in successfully",
            data:{
                user,token
            }
        })
        
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to Login ",
    })
}}
export const authController = {
    register,login
}