import express, { Request, Response } from "express";
import multer from "multer";
import gamesData from "../data/games.json";

const router = express.Router();

/* ---------- ADMIN LOGIN PAGE ---------- */

router.get("/login", (_req: Request, res: Response) => {
  res.render("admin/login");
});

/* ---------- LOGIN ACTION ---------- */

router.post("/login", (req: Request, res: Response) => {

  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    return res.redirect("/admin/products");
  }

  res.render("admin/login", { error: "Invalid username or password" });

});

/* ---------- DASHBOARD ---------- */

router.get("/dashboard", (_req: Request, res: Response) => {
  res.render("admin/dashboard");
});

/* ---------- ORDERS ---------- */

router.get("/orders", (_req: Request, res: Response) => {
  res.render("admin/orders");
});

/* ---------- STORE ---------- */

router.get("/store", (_req: Request, res: Response) => {
  res.redirect("/");
});

/* ---------- STORAGE ---------- */

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, "public/uploads/");
  },
  filename: (_req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/* ---------- DATA ---------- */

let games: any[] = [...gamesData];

let categories: string[] = [
  "Action",
  "RPG",
  "Strategy",
  "MOBA"
];

/* ---------- PRODUCT PAGE ---------- */

router.get("/products", (_req: Request, res: Response) => {
  res.render("admin/products", { games });
});

/* ---------- ADD PRODUCT PAGE ---------- */

router.get("/products/add", (_req: Request, res: Response) => {
  res.render("admin/addProduct", { categories });
});

/* ---------- ADD GAME ---------- */

router.post(
  "/products/add",
  upload.fields([
    { name: "image" },
    { name: "video" }
  ]),
  (req: Request, res: Response) => {

    const { name, price, category } = req.body;

    const files: any = req.files;

    /* add new category automatically */
    if (!categories.includes(category)) {
      categories.push(category);
    }

    const newGame = {
      id: games.length + 1,
      name,
      price,
      category,
      image: files?.image?.[0]?.filename,
      video: files?.video?.[0]?.filename
    };

    games.push(newGame);

    res.redirect("/admin/products");
  }
);

/* ---------- DELETE CATEGORY ---------- */

router.post("/categories/delete/:name", (req: Request, res: Response) => {

  const categoryName = req.params.name;

  categories = categories.filter(c => c !== categoryName);

  res.redirect("/admin/products/add");
});

export default router;