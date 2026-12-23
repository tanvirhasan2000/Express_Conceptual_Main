import { pool } from "../../config/db";
import { IBook } from "./book.interface";


const createBook = async(payload:IBook)=>{
    const {title,description,author,isbn,total_copies,available_copies}=payload;
    const result = await pool.query(
        `
        INSERT INTO books(title,description,author,isbn,total_copies,available_copies)
        VALUES($1,$2,$3,$4,$5,$6) RETURNING * 
        `,[title,description,author,isbn,total_copies,available_copies]
    );
    return result.rows[0];
}

const getBooks=async(search:string)=>{
    let sql = `SELECT * FROM books`;
    let params:any[]=[];
    if(search){
        sql = `SELECT *FROM books WHERE titile ILIKE $1 OR description ILIKE $1`;
        params=[`%${search}%`]
    }
    const result = await pool.query(sql,params
    );

    return result.rows;
}

export const bookServices={
    createBook,getBooks
}