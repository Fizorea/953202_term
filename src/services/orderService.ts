import fs from "fs";

const file = "data/orders.json";

export function getOrders() {
  const data = fs.readFileSync(file, "utf8");
  return JSON.parse(data);
}

export function updateStatus(orderId: string) {
  let orders = getOrders();

  orders = orders.map((o: any) => {
    if (o.id === orderId) {
      o.status = "SHIPPED";
    }
    return o;
  });

  fs.writeFileSync(file, JSON.stringify(orders, null, 2));
}