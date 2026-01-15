import { Router } from "express";
import cors from "cors";
import todoPrismaRoutes from "../modules/todo-prisma/todo-prisma.routes";
import aboutRoutes from "../modules/about/about.routes";
import modernRoutes from "../modules/modern/modern.routes";

const configCors = {
  origin: ["http://localhost:3000"],
};

const router = Router();
router.use("/todo-prisma", cors(configCors), todoPrismaRoutes);
router.use("/about", cors(configCors), aboutRoutes);
router.use("/modern", cors(configCors), modernRoutes);

export default router;
