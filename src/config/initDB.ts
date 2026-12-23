import { pool } from "./db";

const createTableQuery = `
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(14) NOT NULL,
email VARCHAR(30) UNIQUE NOT NULL,
password VARCHAR(200)NOT NULL,
role VARCHAR(20) CHECK(role IN ('admin','member'))
);


CREATE TABLE IF NOT EXISTS books (
id SERIAL PRIMARY KEY,
title VARCHAR(100) NOT NULL,
description VARCHAR(100) NOT NULL,
author VARCHAR(100) NOT NULL, 
isbn VARCHAR(100) NOT NULL,
total_copies INT NOT NULL CHECK(total_copies >= 0),
available_copies INT NOT NULL CHECK(available_copies >= 0),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
`;
export const initDatabase = async () => {
    await pool.query(createTableQuery);
    console.log("Database table create successfully...");

};