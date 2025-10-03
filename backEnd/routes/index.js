import { router as loginrouter } from "./login.js";
import { router as signuprouter } from "./signup.js";
import { router as verifyRouter } from "./verify.js";
import { router as chatRouter } from "./chat.js";
import express, { Router } from "express"
const router = express.Router() ; 
router.use(loginrouter)
router.use(signuprouter)
router.use(verifyRouter)
router.use(chatRouter)
export default router  ; 
