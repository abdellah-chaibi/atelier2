import user from "../models/user.js";
export async function getAllUsers(req, resp) { 
   const user = req.user;
   const salt = await bcrypt.genSalt(10);
   user.password = await bcrypt.hash(user.password, salt);
   await user.create(user);
   resp.status(201).json({ message: "Utilisateur créé avec succès" });
}

export async function login(req,resp){
    const { userName, password } = req.body;
    const user =await user.findOne({ userName });
    if(!user){
        resp.status(404).json({ message: "Utilisateur non trouvé" });
    }
    const res=await bcrypt.compare(password, user.password);
    if(!res){
        resp.status(401).json({ message: "Mot de passe incorrect" });
    }
    resp.status(200).json({ message: "Connexion réussie" });
    resp.json({token,userid:user._id,role:user.role});
}

