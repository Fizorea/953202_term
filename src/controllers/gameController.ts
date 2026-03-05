import { Request, Response } from "express";
import games from "../data/games.json";

interface Game {
    name: string;
    price: number;
    image: string;
}

interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data?: T;
    count?: number;
}

// Get all games
export const getAllGames = (_req: Request, res: Response): void => {
    res.json({
        success: true,
        data: games,
        count: games.length
    } as ApiResponse<typeof games>);
};

// Get a single game by index
export const getGameById = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id, 10);
    
    if (id < 0 || id >= games.length) {
        res.status(404).json({
            success: false,
            message: "Game not found"
        } as ApiResponse<null>);
        return;
    }
    
    res.json({
        success: true,
        data: games[id]
    } as ApiResponse<Game>);
};

// Create a new game (POST)
export const createGame = (req: Request, res: Response): void => {
    const { name, price, image } = req.body;
    
    if (!name || price === undefined || !image) {
        res.status(400).json({
            success: false,
            message: "Missing required fields: name, price, image"
        } as ApiResponse<null>);
        return;
    }
    
    const newGame: Game = {
        name: String(name),
        price: parseFloat(price),
        image: String(image)
    };
    
    (games as any[]).push(newGame);
    
    res.status(201).json({
        success: true,
        message: "Game created successfully",
        data: newGame
    } as ApiResponse<Game>);
};

// Update a game (PUT)
export const updateGame = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id, 10);
    
    if (id < 0 || id >= games.length) {
        res.status(404).json({
            success: false,
            message: "Game not found"
        } as ApiResponse<null>);
        return;
    }
    
    const { name, price, image } = req.body;
    const gameArray = games as any[];
    
    // Update only provided fields
    if (name) gameArray[id].name = String(name);
    if (price !== undefined) gameArray[id].price = parseFloat(price);
    if (image) gameArray[id].image = String(image);
    
    res.json({
        success: true,
        message: "Game updated successfully",
        data: gameArray[id]
    } as ApiResponse<Game>);
};

// Delete a game (DELETE)
export const deleteGame = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id, 10);
    
    if (id < 0 || id >= games.length) {
        res.status(404).json({
            success: false,
            message: "Game not found"
        } as ApiResponse<null>);
        return;
    }
    
    const gameArray = games as any[];
    const deletedGame = gameArray.splice(id, 1);
    
    res.json({
        success: true,
        message: "Game deleted successfully",
        data: deletedGame[0]
    } as ApiResponse<Game>);
};

// Search games by name
export const searchGames = (req: Request, res: Response): void => {
    const searchTerm = req.query.q as string;
    
    if (!searchTerm) {
        res.status(400).json({
            success: false,
            message: "Search query 'q' is required"
        } as ApiResponse<null>);
        return;
    }
    
    const results = (games as any[]).filter((game: Game) =>
        game.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    res.json({
        success: true,
        data: results,
        count: results.length
    } as ApiResponse<Game[]>);
};
