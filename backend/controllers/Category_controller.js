import mongoose from "mongoose";
import Category from "../models/Category.js";

function sendDatabaseError(resp, error) {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return resp.status(400).json({ message: error.message });
  }
  return resp.status(500).json({ message: "Erreur interne du serveur" });
}

export async function getAllCategories(_req, resp) {
  try {
    return resp.json(await Category.find().sort({ createdAt: -1 }));
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}

export async function addCategory(req, resp) {
  if (typeof req.body?.nom !== "string" || !req.body.nom.trim()) {
    return resp.status(400).json({ message: "Le nom de la catégorie est obligatoire" });
  }
  try {
    const category = await Category.create({ nom: req.body.nom });
    return resp.status(201).json(category);
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}

export async function getCategoryById(req, resp) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return resp.status(400).json({ message: "Identifiant invalide" });
  }

  try {
    const category = await Category.findById(id);
    if (!category) {
      return resp.status(404).json({ message: "Catégorie non trouvée" });
    }
    return resp.json(category);
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}

export async function updateCategory(req, resp) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return resp.status(400).json({ message: "Identifiant invalide" });
  }
  if (typeof req.body?.nom !== "string" || !req.body.nom.trim()) {
    return resp.status(400).json({ message: "Le nom de la catégorie est obligatoire" });
  }

  try {
    const category = await Category.findByIdAndUpdate(
      id, { nom: req.body.nom }, { new: true, runValidators: true },
    );
    if (!category) {
      return resp.status(404).json({ message: "Catégorie non trouvée" });
    }
    return resp.json(category);
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}

export async function deleteCategory(req, resp) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return resp.status(400).json({ message: "Identifiant invalide" });
  }

  try {
    const category = await Category.findByIdAndDelete(id);
    if (!category) {
      return resp.status(404).json({ message: "Catégorie non trouvée" });
    }
    return resp.json({ message: "Catégorie supprimée", category });
  } catch (error) {
    return sendDatabaseError(resp, error);
  }
}
