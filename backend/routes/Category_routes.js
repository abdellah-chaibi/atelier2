import express from "express";
import {
  addCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
} from "../controllers/Category_controller.js";
const router = express.Router();

router.route("/").get(getAllCategories).post(addCategory);
router.route("/:id").get(getCategoryById).put(updateCategory).patch(updateCategory).delete(deleteCategory);

export default router;
