import mongoose from "mongoose";
import categorySchema from "../models/Category.js";

function sendDatabaseError(resp, error) {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return resp.status(400).json({ message: error.message });
  } 
  return resp.status(500).json({ message: "Erreur interne du serveur" });
}
export async function getAllCategories(_req, resp) {
  try {
    const categories = await categorySchema.find().sort({ createdAt: -1 });
    return resp.json(categories);
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}

export async function addCategory(req,resp){
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return resp.status(400).json({ message: "Identifiant invalide" });
    }
    try {
        const category = await categorySchema.findById(id);
        if (!category) {
            return resp.status(404).json({ message: "Catégorie non trouvée" });
        }
        return resp.json(category);
    } catch (error) {
        return sendDatabaseError(resp, error);
    }

}