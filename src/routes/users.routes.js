import { Router } from "express";
import { createUser, deleteUser, editUser, getsUsers, getUserById } from "../controllers/users.controllers.js";

const router = Router();
// Mostrar todos los usuaurios
router.get("/users", getsUsers);
// Mostrar un usuario filtrada por id
router.get("/users/:id", getUserById);

// Crear un nuevo usuario
router.post("/users/", createUser);

// ELiminar un usuario
router.delete("/users/:id", deleteUser);

//Editar un usuario
router.put("/users/:id", editUser);

export default router;