import { Router } from "express";
import {  signupUser, signInUser } from "../controllers/userController";
import { signInSchema, userSchema } from "../schemas/userSchema";
import { validateSchema } from "../middlewares/validateSchema";


// import { signInSchema } from "../schemas/userSchema";


const router = Router();

router.post("/signin", validateSchema(signInSchema), signInUser);





router.post("/signup", validateSchema(userSchema), signupUser);

export default router;
