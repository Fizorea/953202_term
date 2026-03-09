import express, { Request, Response } from "express";
import games from "../data/games.json";

const router = express.Router();

/* ---------- ADMIN LOGIN PAGE ---------- */

router.get("/login", (_req: Request, res: Response) => {
    res.render("admin/login");
});

/* ---------- LOGIN ACTION ---------- */

router.post("/login", (req: Request, res: Response) => {

    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
        return res.redirect("/admin/dashboard");
    }

    res.render("admin/login", { error: "Invalid username or password" });
});

/* ---------- DASHBOARD ---------- */

router.get("/dashboard", (_req: Request, res: Response) => {
    res.render("admin/dashboard");
});

/* ---------- PRODUCT MANAGEMENT ---------- */

router.get("/products", (_req: Request, res: Response) => {
    res.render("admin/products", { games });
});

/* ---------- ADD PRODUCT PAGE ---------- */

router.get("/products/add", (_req: Request, res: Response) => {
    res.render("admin/addProduct");
});

/* ---------- ORDERS PAGE ---------- */

router.get("/orders", (_req: Request, res: Response) => {
    res.render("admin/orders");
});

export default router;