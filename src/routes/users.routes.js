import { Router } from "express";
import { getAllUser, getByUserId, addUser, updateUser, deleted} from "../controller/user.controller.js";

const router = Router();

router
    .get('/', getAllUser)
    .get('/:id',getByUserId)
    .post('/', addUser)
    .put("/:id",updateUser)
    .delete('/:id',deleted)

export default router;