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

// HOME ROUTE 
app.get("/", (_req: Request, res: Response) => {
    res.render("home", { 
        featured: featured,
        recommended: recommended,
        newGames: newGames,
        trending: trending
    });
});

// DETAIL ROUTE 
app.get("/detail", (_req: Request, res: Response) => {

    const game = {
        name: "Sample Game",
        price: 29.99,
        image: "/images/sample.jpg"
    };

    res.render("detail", { game });
});

// CART ROUTE
// CART
let cart = [
    {
        name: "MENACE",
        price: 599,
        image: "/images/menace.jpg"
    },
    {
        name: "Cyberpunk 2077",
        price: 899,
        image: "/images/cyberpunk.jpg"
    }
];

/* ---------------- CART PAGE ---------------- */

app.get("/cart", (_req: Request, res: Response) => {

    const subtotal = cart.reduce((sum, game) => sum + game.price, 0);

    res.render("cart", {
        cart,
        subtotal
    });

});

/* ---------------- REMOVE ITEM ---------------- */

app.get("/cart/remove/:index", (req: Request, res: Response) => {

    const index = parseInt(req.params.index);

    if (!isNaN(index)) {
        cart.splice(index, 1);
    }

    res.redirect("/cart");

});

// PAYMENT ROUTE 
app.get("/payment", (_req: Request, res: Response) => {

    const cart = [
        {
            name: "MENACE",
            price: 599,
            image: "/images/menace.jpg"
        },
        {
            name: "Cyberpunk 2077",
            price: 899,
            image: "/images/cyberpunk.jpg"
        }
    ];

    const subtotal = cart.reduce((sum, game) => sum + game.price, 0);
    const vat = subtotal * 0.07;
    const total = subtotal + vat;

    res.render("payment", {
        cart,
        subtotal,
        vat,
        total
    });
});

// CONFIRMED ROUTE
app.get("/success", (_req: Request, res: Response) => {

    const game = {
        name: "MENACE",
        price: 599,
        image: "/images/menace.jpg"
    };

    res.render("success", { game });
});

// PENDNG ROUTE
app.get("/pending", (_req: Request, res: Response) => {

    const game = {
        name: "MENACE",
        price: 599,
        image: "/images/menace.jpg"
    };

    res.render("pending", { game });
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
