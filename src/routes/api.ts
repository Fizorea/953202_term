import express, { Router } from "express";
import * as gameController from "../controllers/gameController";

const router: Router = express.Router();

// API Routes
// GET all games
router.get("/games", gameController.getAllGames);

// GET a specific game by ID
router.get("/games/:id", gameController.getGameById);

// POST create a new game
router.post("/games", gameController.createGame);

// PUT update a game
router.put("/games/:id", gameController.updateGame);

// DELETE a game
router.delete("/games/:id", gameController.deleteGame);

// GET search games
router.get("/search", gameController.searchGames);

export default router;
