const updateDrinkIdInput = document.querySelector("#updateDrinkIdInput");
const updatePriceInput = document.querySelector("#updatePriceInput");
const updateStockInput = document.querySelector("#updateStockInput");
const outputBox = document.querySelector("#outputBox");

export const updateDrink = async () => {
    const drinkId = Number(updateDrinkIdInput.value);
    const newPrice = updatePriceInput.value;
    const updateStock = updateStockInput.value;

    if (drinkId <= 0 || !Number.isInteger(drinkId)) {
        return outputBox.textContent = `enter a valid drink id.`
    }

    const res = await fetch(`/drinks/${drinkId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            price: newPrice !== "" ? newPrice.trim() : undefined,
            stock: updateStock !== "" ? updateStock.trim() : undefined
        })
    });

    const data = await res.json();

    if (res.ok) {
        outputBox.textContent = `${data.name} is updated.`
    } else {
        outputBox.textContent = `update failed: ${data.error}`;
    }
}