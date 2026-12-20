// Thread & Style Boutique - Market Stall Calculator
// A made-up fabric and sewing stall. All prices are in naira (₦).

const products = [
  { name: "Ankara fabric (6 yards)", price: 8500, quantity: 12 },
  { name: "Lace fabric (5 yards)", price: 15000, quantity: 4 },
  { name: "Aso-oke set", price: 25000, quantity: 3 },
  { name: "Adire fabric (6 yards)", price: 6500, quantity: 9 },
  { name: "Plain cotton (per yard)", price: 3500, quantity: 20 },
  { name: "Buttons (pack)", price: 500, quantity: 40 },
  { name: "Zipper", price: 300, quantity: 25 },
  { name: "Sewing thread", price: 400, quantity: 30 },
  { name: "Gele (head tie)", price: 4500, quantity: 6 },
  { name: "Measuring tape", price: 700, quantity: 15 },
];

const order = [
  { name: "Ankara fabric (6 yards)", quantity: 3 },
  { name: "Lace fabric (5 yards)", quantity: 1 },
  { name: "Buttons (pack)", quantity: 5 },
];

const FREE_DELIVERY_FROM = 50000;
const DELIVERY_FEE = 2000;

function naira(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function totalStockValue(products) {
  let total = 0;
  for (const product of products) {
    total += product.price * product.quantity;
  }
  return total;
}

function lowStock(products) {
  return products.filter(function (product) {
    return product.quantity < 5;
  });
}

function deliveryFee(subtotal) {
  if (subtotal >= FREE_DELIVERY_FROM) {
    return 0;
  }
  return DELIVERY_FEE;
}

function buildReceipt(order, products) {
  let subtotal = 0;
  const lines = [];

  for (const item of order) {
    const product = products.find(function (p) {
      return p.name === item.name;
    });

    if (product === undefined) {
      console.log("Not found, skipped: " + item.name);
      continue;
    }
    if (item.quantity > product.quantity) {
      console.log("Not enough stock, skipped: " + item.name);
      continue;
    }

    const lineTotal = product.price * item.quantity;
    subtotal += lineTotal;
    lines.push({
      name: product.name,
      quantity: item.quantity,
      price: product.price,
      lineTotal: lineTotal,
    });
  }

  const delivery = deliveryFee(subtotal);
  return {
    lines: lines,
    subtotal: subtotal,
    delivery: delivery,
    total: subtotal + delivery,
  };
}

console.log("=== Thread & Style Boutique ===\n");
console.log("Total stock value: " + naira(totalStockValue(products)));
console.log("\nLow-stock items (fewer than 5):");
for (const product of lowStock(products)) {
  console.log("- " + product.name + " (" + product.quantity + " left)");
}

const receipt = buildReceipt(order, products);
console.log("\n--- Receipt ---");
for (const line of receipt.lines) {
  console.log(
    line.name + ": " + line.quantity + " x " + naira(line.price) +
      " = " + naira(line.lineTotal)
  );
}
console.log("Subtotal: " + naira(receipt.subtotal));
console.log("Delivery: " + naira(receipt.delivery));
console.log("Total:    " + naira(receipt.total));
