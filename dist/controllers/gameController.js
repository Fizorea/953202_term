"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchGames = exports.deleteGame = exports.updateGame = exports.createGame = exports.getGameById = exports.getAllGames = void 0;
const games_json_1 = __importDefault(require("../data/games.json"));
// Get all games
const getAllGames = (_req, res) => {
    res.json({
        success: true,
        data: games_json_1.default,
        count: games_json_1.default.length
    });
};
exports.getAllGames = getAllGames;
// Get a single game by index
const getGameById = (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (id < 0 || id >= games_json_1.default.length) {
        res.status(404).json({
            success: false,
            message: "Game not found"
        });
        return;
    }
    res.json({
        success: true,
        data: games_json_1.default[id]
    });
};
exports.getGameById = getGameById;
// Create a new game (POST)
const createGame = (req, res) => {
    const { name, price, image } = req.body;
    if (!name || price === undefined || !image) {
        res.status(400).json({
            success: false,
            message: "Missing required fields: name, price, image"
        });
        return;
    }
    const newGame = {
        name: String(name),
        price: parseFloat(price),
        image: String(image)
    };
    games_json_1.default.push(newGame);
    res.status(201).json({
        success: true,
        message: "Game created successfully",
        data: newGame
    });
};
exports.createGame = createGame;
// Update a game (PUT)
const updateGame = (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (id < 0 || id >= games_json_1.default.length) {
        res.status(404).json({
            success: false,
            message: "Game not found"
        });
        return;
    }
    const { name, price, image } = req.body;
    const gameArray = games_json_1.default;
    // Update only provided fields
    if (name)
        gameArray[id].name = String(name);
    if (price !== undefined)
        gameArray[id].price = parseFloat(price);
    if (image)
        gameArray[id].image = String(image);
    res.json({
        success: true,
        message: "Game updated successfully",
        data: gameArray[id]
    });
};
exports.updateGame = updateGame;
// Delete a game (DELETE)
const deleteGame = (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (id < 0 || id >= games_json_1.default.length) {
        res.status(404).json({
            success: false,
            message: "Game not found"
        });
        return;
    }
    const gameArray = games_json_1.default;
    const deletedGame = gameArray.splice(id, 1);
    res.json({
        success: true,
        message: "Game deleted successfully",
        data: deletedGame[0]
    });
};
exports.deleteGame = deleteGame;
// Search games by name
const searchGames = (req, res) => {
    const searchTerm = req.query.q;
    if (!searchTerm) {
        res.status(400).json({
            success: false,
            message: "Search query 'q' is required"
        });
        return;
    }
    const results = games_json_1.default.filter((game) => game.name.toLowerCase().includes(searchTerm.toLowerCase()));
    res.json({
        success: true,
        data: results,
        count: results.length
    });
};
exports.searchGames = searchGames;
//# sourceMappingURL=gameController.js.map