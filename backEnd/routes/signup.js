import express, { Router } from "express" ; 
import bcrypt from "bcryptjs";
import user from "../model/user.js";
export const router = express.Router() ;
router.post("/signup", async (req,res)=>
{
  try
  {
    const {username ,email,password} = req.body
    const salt = await bcrypt.genSalt(10) ; 
    const encrypted = await bcrypt.hash(password ,salt)
    await user.create({username:username,email:email,password:encrypted})
    return res.status(200).json({message:"account created successfully"})
  }
  catch(error)
  {
    if(error.code===11000)
    {
      return res.status(400).json({message:"User already exists or username taken"})
    }
    console.log(error) ; 
    return res.status(500).json({message:"Server Error"})
  }
  
  
}) 
