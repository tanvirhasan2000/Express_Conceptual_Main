import { bookServices } from "./books.services";
import { RequestHandler } from "express";
const createBook: RequestHandler = async (req, res) => {
    try {
        const { title, description, author, isbn, total_copies, available_copies } = req.body;

        if (!title || !description || !author || !isbn) {
            res.status(400).json({
                success: false,
                message: "title, description, author, and isbn are required",
            });
            return;
        }

        if (typeof total_copies !== "number" || typeof available_copies !== "number") {
            res.status(400).json({
                success: false,
                message: "total_copies and available_copies must be numbers",
            });
            return;
        }

        const result = await bookServices.createBook(req.body);

        res.send({
            message: "Book created successfully",
            data: result,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to create book",
        });
    }
};
const getBook: RequestHandler = async (req, res) => {
    try {
        const result = await bookServices.getBooks(req.query.search as string);

        res.status(200).json({
            success: false,
            message: "books retrived successfully ",
            data: result
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to GEt books ",
        });
    }
}
const updateBook: RequestHandler = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await bookServices.updateBook(id as string, req.body);

        res.status(200).json({
            success: false,
            message: "Updated Book successfully ",
            data: result
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to Update books ",
        });
    }
}
const deleteBooks: RequestHandler = (req, res) => {
    try {
        const {id}=req.params;
        bookServices.deleteBooks(id as string);
        res.status(200).json({
            success: false,
            message: "Delete Book successfully ",
            
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to Update books ",
        });
    }
}

export const bookController = {
    createBook, getBook, updateBook,deleteBooks
};