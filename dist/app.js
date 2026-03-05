"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const featured_json_1 = __importDefault(require("./data/featured.json"));
const recommended_json_1 = __importDefault(require("./data/recommended.json"));
const new_json_1 = __importDefault(require("./data/new.json"));
const trending_json_1 = __importDefault(require("./data/trending.json"));
const api_1 = __importDefault(require("./routes/api"));
const app = (0, express_1.default)();
const PORT = 3000;
// Middleware
app.set("view engine", "ejs");
app.use(express_1.default.static("public"));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// API Routes
app.use("/api", api_1.default);
// View Routes
app.get("/", (_req, res) => {
    res.render("home", {
        featured: featured_json_1.default,
        recommended: recommended_json_1.default,
        newGames: new_json_1.default,
        trending: trending_json_1.default
    });
});
// Health check endpoint
app.get("/health", (_req, res) => {
    res.json({
        status: "OK",
        message: "Server is running",
        timestamp: new Date().toISOString()
    });
});
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        path: req.path
    });
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API running on http://localhost:${PORT}/api`);
});
//# sourceMappingURL=app.js.map