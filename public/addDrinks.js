const newDrinkNameInput = document.querySelector("#newDrinkNameInput");
const newDrinkPriceInput = document.querySelector("#newDrinkPriceInput");
const newDrinkStockInput = document.querySelector("#newDrinkStockInput");
const outputBox = document.querySelector("#outputBox");

export const addDrinks = async () => {
    const name = newDrinkNameInput.value;
    const price = Number(newDrinkPriceInput.value);
    const stock = Number(newDrinkStockInput.value);

    const res = await fetch("/drinks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: name,
            price: price,
            stock: stock
        })
    });

    const data = await res.json();
    if (res.ok) {
        outputBox.textContent = `${data.drink.name} ${data.message}.`;
    } else {
        outputBox.textContent = `${data.error}`;
    }
}