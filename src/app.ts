import express, { Express, Request, Response } from "express";
import featured from "./data/featured.json";
import recommended from "./data/recommended.json";
import newGames from "./data/new.json";
import trending from "./data/trending.json";
import apiRoutes from "./routes/api";

const app: Express = express();
const PORT: number = 3000;

// Middleware
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api", apiRoutes);

// View Routes
app.get("/", (_req: Request, res: Response) => {
    res.render("home", { 
        featured: featured,
        recommended: recommended,
        newGames: newGames,
        trending: trending
    });
});

// Health check endpoint
app.get("/health", (_req: Request, res: Response) => {
    res.json({
        status: "OK",
        message: "Server is running",
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use((req: Request, res: Response) => {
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
