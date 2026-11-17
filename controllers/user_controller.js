import user from "../models/user.js";
export async function getAllUsers(req, resp) { 
   const user = req.user;
   const salt = await bcrypt.genSalt(10);
   user.password = await bcrypt.hash(user.password, salt);
   await user.create(user);
   resp.status(201).json({ message: "Utilisateur créé avec succès" });
}