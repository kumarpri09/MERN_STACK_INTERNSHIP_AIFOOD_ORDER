import express from "express";
import { generateRecipe } from "../controllers/recipieController";


const router=express.Router();

router.post("/generate", generateRecipe)

export default router