import { Router } from "express";
import { bookController } from "./book.controller";
import { authMiddleware } from "../../middleware/auth";

const bookRouter = Router();

bookRouter.post("/",bookController.createBook);
bookRouter.get("/",authMiddleware.verifyToken,authMiddleware.authorizedRoles("admin"),bookController.getBook);
bookRouter.put("/:id",bookController.updateBook);
bookRouter.delete("/:id",bookController.deleteBooks);

export default  bookRouter;