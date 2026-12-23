import { pool } from "../../config/db";
import { IBook } from "./book.interface";


const createBook = async (payload: IBook) => {
    const { title, description, author, isbn, total_copies, available_copies } = payload;
    const result = await pool.query(
        `
        INSERT INTO books(title,description,author,isbn,total_copies,available_copies)
        VALUES($1,$2,$3,$4,$5,$6) RETURNING * 
        `, [title, description, author, isbn, total_copies, available_copies]
    );
    return result.rows[0];
}

const getBooks = async (search: string) => {
    let sql = `SELECT * FROM books`;
    let params: any[] = [];
    if (search) {
        sql = `SELECT *FROM books WHERE titile ILIKE $1 OR description ILIKE $1`;
        params = [`%${search}%`]
    }
    const result = await pool.query(sql, params
    );

    return result.rows;
}

// implementing update method 
// --getting info 
// --set method 

const updateBook = async (id: string, payload: Partial<IBook>)=>{
    // destructing all the book info from payload 
    const { title, description, author, isbn, total_copies, available_copies } = payload;
    // update in database 
    const sql = `
        UPDATE books 
        SET title =COALESCE($1,title),
        description=COALESCE($2,description),
         author=COALESCE($3,author),
          isbn=COALESCE($4,isbn),
           total_copies=COALESCE($5,total_copies),
           available_copies=COALESCE($6,available_copies)
           WHERE id =$7 RETURNING *
    `

    const result = await pool.query(sql, [title ?? null, description ?? null, author ?? null, isbn ?? null, total_copies ?? null, available_copies ?? null, Number(id)])
    return result ;
}
const deleteBooks=(id:string)=>{
    const sql=`DELETE FROM books WHERE id=$1`;
    pool.query(sql,[id]);
}

export const bookServices = {
    createBook, getBooks,updateBook,deleteBooks
}