import express from 'express'
import dotenv from "dotenv"
dotenv.config()
export const router = express.Router()

router.post("/chat" ,async (req,res)=>{
    const {question} = req.body
    const token = process.env.OPENROUTER_TOKEN
    const apiRoute = "https://openrouter.ai/api/v1/chat/completions"
    const payload = {
        model:"x-ai/grok-4-fast:free", 
        messages: [
            {
              role: "user",
              content: String(question || "")
            }
          ]
    }
    try
    {
        const response = await fetch(apiRoute , {method:"POST" , 
            headers:{
                "Content-Type":"application/json",
                "Authorization" : `Bearer ${token}`
            },
            body : JSON.stringify(payload)
        })
        const answer = await response.json()
        console.log(answer) ; 
        return res.json({question:question ,answer:answer.choices[0].message.content})
    }
    catch(err)
    { 
        console.log(err)
        res.json({question:question ,answer:"unable to talk to ai agent"})
    }
    
    
})