import { pool } from "../../config/db";
import { jwtHelpers } from "../../utils/jwt";
import { passwordHelpers } from "../../utils/passwordHelpers";
import { IUser } from "./auth.interface";

 const authRegister = async(payload:IUser)=>{
    const { name, email, password, role } = payload;

        const hashPassword = await passwordHelpers.hashPassword(password);

        const query = `
            INSERT INTO users (name, email, password, role)
            VALUES ($1, $2, $3, $4) RETURNING id,name,email,password,role;
        `;
        const values = [name, email, hashPassword, role];

        const result = await pool.query(query, values);
        return result; 
 }
 const login=async (email:string,password:string)=>{
    // checking if user exists or not 
    const isUserExists = await pool.query(`
        SELECT * FROM users WHERE email = $1
        `,[email]);
    const user = isUserExists.rows[0];
    if(!user || !passwordHelpers.compareHash(password,user.password)){
        const error = new Error("Invalid email or password");
        throw error;
    }
    
    const token =jwtHelpers.generateToken({id:user.id,email:user.email,role:user.role});
    return {user,token} 
 }

 export const   authService={
authRegister,login
 }   