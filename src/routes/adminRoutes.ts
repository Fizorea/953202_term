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

/* ---------- FILE UPLOAD ---------- */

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

let games: any[] = gamesData.map((game: any, index: number) => ({

  id: index + 1,

  name: game.name,
  price: game.price,

  categories: game.categories || ["General"],

  image: game.image,
  video: game.video,

  trending: game.trending || false,
  recommended: game.recommended || false,
  newGame: game.newGame || false

}));

let categories: string[] = [
  "Action",
  "RPG",
  "Strategy",
  "MOBA"
];

/* ---------- PRODUCTS PAGE ---------- */

router.get("/products", (_req: Request, res: Response) => {

  res.render("admin/products", {
    games,
    categories
  });

});

/* ---------- ADD PRODUCT PAGE ---------- */

router.get("/products/add", (_req: Request, res: Response) => {

  res.render("admin/addProduct", {
    categories
  });

});

/* ---------- ADD GAME ---------- */

router.post(
  "/products/add",
  upload.fields([
    { name: "image" },
    { name: "video" }
  ]),
  (req: Request, res: Response) => {

    const { name, price, categories: categoryInput } = req.body;

    const files: any = req.files;

    const categoryArray = categoryInput
      .split(",")
      .map((c: string) => c.trim());

    /* add categories to list if new */

    categoryArray.forEach((cat: string) => {
      if (!categories.includes(cat)) {
        categories.push(cat);
      }
    });

    const newGame = {

      id: Math.max(...games.map(g => g.id), 0) + 1,

      name,
      price,

      categories: categoryArray,

      image: files?.image?.[0]?.filename,
      video: files?.video?.[0]?.filename,

      trending: false,
      recommended: false,
      newGame: false

    };

    games.push(newGame);

    res.redirect("/admin/products");

  }
);

/* ---------- EDIT GAME ---------- */

router.get("/products/edit/:id", (req: Request, res: Response) => {

  const gameId = parseInt(req.params.id);

  const game = games.find(g => g.id === gameId);

  if (!game) {
    return res.redirect("/admin/products");
  }

  res.render("admin/editProduct", {
    game,
    categories
  });

});

/* ---------- UPDATE GAME ---------- */

router.post(
  "/products/edit/:id",
  upload.fields([
    { name: "image" },
    { name: "video" }
  ]),
  (req: Request, res: Response) => {

    const gameId = parseInt(req.params.id);

    const game = games.find(g => g.id === gameId);

    if (!game) {
      return res.redirect("/admin/products");
    }

    const { name, price, categories: categoryInput, trending, recommended, newGame } = req.body;

    const files: any = req.files;

    const categoryArray = categoryInput
      .split(",")
      .map((c: string) => c.trim());

    game.name = name;
    game.price = price;

    game.categories = categoryArray;

    game.trending = trending === "on";
    game.recommended = recommended === "on";
    game.newGame = newGame === "on";

    if (files?.image) {
      game.image = files.image[0].filename;
    }

    if (files?.video) {
      game.video = files.video[0].filename;
    }

    categoryArray.forEach((cat: string) => {
      if (!categories.includes(cat)) {
        categories.push(cat);
      }
    });

    res.redirect("/admin/products");

  }
);

/* ---------- DELETE GAME ---------- */

router.post("/products/delete/:id", (req: Request, res: Response) => {

  const gameId = parseInt(req.params.id);

  games = games.filter(g => g.id !== gameId);

  res.redirect("/admin/products");

});

/* ---------- DELETE CATEGORY ---------- */

router.post("/categories/delete/:name", (req: Request, res: Response) => {

  const categoryName = req.params.name;

  categories = categories.filter(c => c !== categoryName);

  res.redirect("/admin/products/add");

});

/* ---------- TOGGLE TRENDING ---------- */

router.post("/products/toggle-trending/:id", (req: Request, res: Response) => {

  const id = parseInt(req.params.id);

  const game = games.find(g => g.id === id);

  if (game) {
    game.trending = !game.trending;
  }

  res.redirect("/admin/products");

});

/* ---------- TOGGLE RECOMMENDED ---------- */

router.post("/products/toggle-recommended/:id", (req: Request, res: Response) => {

  const id = parseInt(req.params.id);

  const game = games.find(g => g.id === id);

  if (game) {
    game.recommended = !game.recommended;
  }

  res.redirect("/admin/products");

});

export default router;