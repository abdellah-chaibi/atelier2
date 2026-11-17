import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      trim: true,
    },
   
   
  },
  
);




const category = mongoose.model("Category", categorySchema);

export default category;
