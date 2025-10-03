import express from "express" ; 
import jwt from "jsonwebtoken";
import dotenv from "dotenv"

dotenv.config()
export const router  = express.Router()

router.get("/verify" , async(req,res)=>
  {
      const authHeader = req.headers.authorization
      const token = authHeader && authHeader.split(" ")[1]; 
      if(!token)
      {
        return res.status(401).json({ message: "No token provided" });
      }
      try
      {
        const decoded = jwt.verify(token , process.env.JWT_SECRET)
        return res.status(200).json({message:"valid"}) ; 
      }
      catch(err)
      {
        console.error(err)
        return res.status(401).json({ message: "Invalid token" });
      }
})