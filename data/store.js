export let drinks = [
    { id: 1, name: "Cucumber Lemonade", price: 25, stock: 20 },
    { id: 2, name: "Mango Shake", price: 45, stock: 12 },
    { id: 3, name: "Buko Pandan", price: 35, stock: 8 },
];

export let orders = [];
export let nextOrderId = 1;

export function getNextOrderId() {
    return nextOrderId++;
}