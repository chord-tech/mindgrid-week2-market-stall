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

console.log("=== Thread & Style Boutique ===\n");
console.log("Total stock value: " + naira(totalStockValue(products)));
console.log("\nLow-stock items (fewer than 5):");
for (const product of lowStock(products)) {
  console.log("- " + product.name + " (" + product.quantity + " left)");
}
console.log("\nDelivery rule: free from " + naira(FREE_DELIVERY_FROM) + ", else " + naira(DELIVERY_FEE));
