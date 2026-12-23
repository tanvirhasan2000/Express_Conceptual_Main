import { Router } from "express";
import { bookController } from "./book.controller";

const bookRouter = Router();

bookRouter.post("/",bookController.createBook);
bookRouter.get("/",bookController.getBook);

export default  bookRouter;