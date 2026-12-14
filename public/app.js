import { findById } from "./findByIdBtn.js";
import { loadBtn } from "./loadBtn.js";
import { filterStock } from "./filterStock.js";
import { placeOrder } from "./placeOrder.js";
import { loadOrders } from "./loadOrders.js";
import { addDrinks } from "./addDrinks.js";
import { updateDrink } from "./updateDrink.js";

const findByIdBtn = document.querySelector("#findByIdBtn");
const loadMenuBtn = document.querySelector("#loadMenuBtn");
const maxStockInput = document.querySelector("#maxStockInput");
const filterStockBtn = document.querySelector("#filterStockBtn");
const loadOrdersBtn = document.querySelector("#loadOrdersBtn");
const placeOrderBtn = document.querySelector("#placeOrderBtn");
const addDrinkBtn = document.querySelector("#addDrinkBtn");
const updateDrinkBtn = document.querySelector("#updateDrinkBtn");

findByIdBtn.addEventListener("click", findById);

if (loadMenuBtn) {
  loadMenuBtn.addEventListener("click", loadBtn);
}

if (filterStockBtn && maxStockInput) {
  filterStockBtn.addEventListener("click", filterStock);
}

placeOrderBtn.addEventListener("click", placeOrder);

loadOrdersBtn.addEventListener("click", loadOrders);

addDrinkBtn.addEventListener("click", addDrinks);

updateDrinkBtn.addEventListener("click", updateDrink);