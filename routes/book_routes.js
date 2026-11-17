import express from "express";
import {
  addBook,
  deleteBook,
  getAllBooks,
  getBookById,
  updateBook,
} from "../controllers/book_controller.js";

const router = express.Router();

router.route("/").get(getAllBooks).post(addBook);
router.route("/:id").get(getBookById).put(updateBook).patch(updateBook).delete(deleteBook);

export default router;
