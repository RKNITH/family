
import express from "express";
import { addPerson, aboutPerson } from "../controllers/member.controller.js";

const memberRouter = express.Router();

memberRouter.post("/addPerson", addPerson);
memberRouter.get("/about/:name", aboutPerson);

export default memberRouter;
