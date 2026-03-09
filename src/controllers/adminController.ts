import { Request, Response } from "express";
import games from "../data/games.json";

// Admin login page
export function showLogin(_req: Request, res: Response) {
    res.render("admin/login");
}

// Login logic
export function login(req: Request, res: Response) {
    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
        return res.redirect("/admin/dashboard");
    }

    res.render("admin/login", { error: "Invalid login" });
}

// Dashboard
export function dashboard(_req: Request, res: Response) {
    res.render("admin/dashboard");
}

// Products page
export function products(_req: Request, res: Response) {
    res.render("admin/products", { games });
}

// Orders page
export function orders(_req: Request, res: Response) {
    res.render("admin/orders");
}