import fs from "fs";

const file = "data/products.json";

export function getProducts() {
  const data = fs.readFileSync(file, "utf8");
  return JSON.parse(data);
}

export function getProductById(id: string) {
  const products = getProducts();
  return products.find((p: any) => p.id === id);
}

export function addProduct(product: any) {
  const products = getProducts();
  product.id = Date.now().toString();
  products.push(product);
  fs.writeFileSync(file, JSON.stringify(products, null, 2));
}

export function updateProduct(id: string, updated: any) {
  let products = getProducts();
  products = products.map((p: any) =>
    p.id === id ? { ...p, ...updated } : p
  );
  fs.writeFileSync(file, JSON.stringify(products, null, 2));
}

export function deleteProduct(id: string) {
  let products = getProducts();
  products = products.filter((p: any) => p.id !== id);
  fs.writeFileSync(file, JSON.stringify(products, null, 2));
}