import express, { Express, Request, Response } from "express";
import session from "express-session";
import featured from "./data/featured.json";
import recommended from "./data/recommended.json";
import newGames from "./data/new.json";
import trending from "./data/trending.json";
import games from "./data/games.json";
import apiRoutes from "./routes/api";
import adminRoutes from "./routes/adminRoutes";

// Extend session interface
declare module 'express-session' {
    interface SessionData {
        cart?: any[];
    }
}

const app: Express = express();
const PORT: number = 3000;

// Middleware
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(session({
    secret: 'gamehub-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true in production with HTTPS
}));

// API Routes
app.use("/api", apiRoutes);
app.use("/admin", adminRoutes);

// Cart API Routes
app.post("/api/cart/add", (req: Request, res: Response) => {
    const { gameId } = req.body;
    
    if (gameId === undefined || gameId < 0 || gameId >= games.length) {
        return res.status(400).json({ success: false, message: "Invalid game ID" });
    }
    
    const game = games[gameId];
    const cart = req.session.cart || [];
    
    // Check if game is already in cart
    const existingIndex = cart.findIndex((item: any) => item.name === game.name);
    if (existingIndex === -1) {
        cart.push({ ...game });
    }
    
    req.session.cart = cart;
    
    return res.json({ 
        success: true, 
        message: "Game added to cart", 
        cartCount: cart.length 
    });
});

app.get("/api/cart", (req: Request, res: Response) => {
    const cart = req.session.cart || [];
    const subtotal = cart.reduce((sum: number, game: any) => sum + game.price, 0);
    
    res.json({
        success: true,
        cart,
        subtotal,
        count: cart.length
    });
});

app.delete("/api/cart/:index", (req: Request, res: Response) => {
    const index = parseInt(req.params.index);
    const cart = req.session.cart || [];
    
    if (isNaN(index) || index < 0 || index >= cart.length) {
        return res.status(400).json({ success: false, message: "Invalid cart index" });
    }
    
    cart.splice(index, 1);
    req.session.cart = cart;
    
    return res.json({ 
        success: true, 
        message: "Item removed from cart",
        cartCount: cart.length 
    });
});

app.post("/api/cart/clear", (req: Request, res: Response) => {
    req.session.cart = [];
    return res.json({ success: true, message: "Cart cleared" });
});

// View Routes

// HOME ROUTE 
app.get("/", (req: Request, res: Response) => {
    // Add index to each game for linking to detail pages
    const featuredWithIndex = featured.map(game => ({
        ...game,
        index: games.findIndex(g => g.name === game.name)
    }));
    
    const recommendedWithIndex = recommended.map(game => ({
        ...game,
        index: games.findIndex(g => g.name === game.name)
    }));
    
    const newGamesWithIndex = newGames.map(game => ({
        ...game,
        index: games.findIndex(g => g.name === game.name)
    }));
    
    const trendingWithIndex = trending.map(game => ({
        ...game,
        index: games.findIndex(g => g.name === game.name)
    }));

    const cartCount = (req.session.cart || []).length;

    res.render("home", { 
        featured: featuredWithIndex,
        recommended: recommendedWithIndex,
        newGames: newGamesWithIndex,
        trending: trendingWithIndex,
        cartCount
    });
});

// DETAIL ROUTE 
app.get("/detail/:id", (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id < 0 || id >= games.length) {
        return res.status(404).render("error", { message: "Game not found" });
    }

    const game = games[id];
    res.render("detail", { game, gameId: id });
});

// Add to cart from detail page
app.post("/detail/:id/add-to-cart", (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id < 0 || id >= games.length) {
        return res.status(400).json({ success: false, message: "Invalid game ID" });
    }
    
    const game = games[id];
    const cart = req.session.cart || [];
    
    // Check if game is already in cart
    const existingIndex = cart.findIndex((item: any) => item.name === game.name);
    if (existingIndex === -1) {
        cart.push({ ...game });
    }
    
    req.session.cart = cart;
    
    return res.redirect("/cart");
});

// CART ROUTE
/* ---------------- CART PAGE ---------------- */

app.get("/cart", (req: Request, res: Response) => {
    const cart = req.session.cart || [];
    const subtotal = cart.reduce((sum: number, game: any) => sum + game.price, 0);

    res.render("cart", {
        cart,
        subtotal
    });
});

/* ---------------- REMOVE ITEM ---------------- */

app.get("/cart/remove/:index", (req: Request, res: Response) => {
    const index = parseInt(req.params.index);
    const cart = req.session.cart || [];

    if (!isNaN(index) && index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        req.session.cart = cart;
    }

    res.redirect("/cart");
});

// PAYMENT ROUTE 
app.get("/payment", (req: Request, res: Response) => {
    const cart = req.session.cart || [];

    const subtotal = cart.reduce((sum: number, game: any) => sum + game.price, 0);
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
app.get("/success", (req: Request, res: Response) => {
    const cart = req.session.cart || [];
    
    res.render("success", { cart });
});

// PENDNG ROUTE
app.get("/pending", (req: Request, res: Response) => {
    const cart = req.session.cart || [];
    
    res.render("pending", { cart });
});

// WISHLIST ROUTE
app.get("/wishlist", (_req, res) => {

    const wishlist = [
        {
            index: 1,
            name: "Cyberpunk 2077",
            price: 899,
            image: "/images/cyberpunk.jpg"
        },
        {
            index: 2,
            name: "MENACE",
            price: 599,
            image: "/images/menace.jpg"
        }
    ];

    res.render("wishlist", { wishlist });
});

// LIBRARY ROUTE
app.get("/library", (_req, res) => {

const library = [
{
name:"Cyberpunk 2077",
image:"/images/cyberpunk.jpg"
},
{
name:"MENACE",
image:"/images/menace.jpg"
},
{
name:"Minecraft",
image:"/images/minecraft.jpg"
}
];

res.render("library",{ library });

});

// PROFILE ROUTE
app.get("/profile", (_req, res) => {

const user = {
username: "Player123",
about: "I love RPG and open world games."
};

const games = [
{
name: "Cyberpunk 2077",
image: "/images/cyberpunk.jpg"
},
{
name: "MENACE",
image: "/images/menace.jpg"
}
];

res.render("profile", { user, games });

});

// SEARCH ROUTE
app.get("/search", (req, res) => {

const query = req.query.q || "";

const results = [
{
index:1,
name:"Resident Evil 4",
price:1090,
image:"/images/re4.jpg",
releaseDate:"25 Jan 2019"
},
{
index:2,
name:"Dead by Daylight",
price:399,
image:"/images/dbd.jpg",
releaseDate:"15 Jun 2016"
}
];

res.render("search",{
query,
results
});

});

// Complete order route
app.post("/complete-order", (req: Request, res: Response) => {
    // In a real app, this would process payment and save order to database
    // For now, just clear the cart and redirect to success
    req.session.cart = [];
    res.redirect("/success");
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

/* ADMIN ROUTES */
app.use("/admin", adminRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API running on http://localhost:${PORT}/api`);
});
