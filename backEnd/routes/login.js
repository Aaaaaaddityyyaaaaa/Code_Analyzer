import express, { Router } from "express" ;
import user from "../model/user.js";
import bcrypt from "bcryptjs";
import jwt  from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config()
export const router = express.Router() ;
router.post("/login", async (req,res)=>
{
  try{
    const {username ,password} = req.body
    const u = await user.findOne({username:username}) 
    if(u)
    {
      const Matched = await bcrypt.compare(password,u.password)
      if(Matched)
      {
        const token = jwt.sign({id:u._id , uname : u.username},process.env.JWT_SECRET,{expiresIn:'1h'})

        return res.status(200).json({uname:u.username,message:"loggedin",token:token,})
      }
      else{
        return res.status(400).json({message:"wrong id or password"})
      }
    }
    else
    {
      return res.status(400).json({message :"wrong id or password"})
    }
  }
  catch(err)
  {
    console.error(err) ; 
    return res.status(500).json({message:"server error"})
  }
  
}
) 
