import express, { json } from "express"
import connectDB from "./config/db.js"
import router from "./routes/index.js"
import cors from "cors"
const app = express()
app.use(express.json())
app.use(cors())
app.use("/api/user",router)
connectDB()
.then(()=>app.listen(5000 , ()=>{console.log("connected")})
)

