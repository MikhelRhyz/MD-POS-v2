const orderDrinkIdInput = document.querySelector("#orderDrinkIdInput");
const orderQtyInput = document.querySelector("#orderQtyInput");
const outputBox = document.querySelector("#outputBox");

export const placeOrder = async () => {
    const drinkId = Number(orderDrinkIdInput.value);
    const orderQty = Number(orderQtyInput.value);

    const res = await fetch("/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: drinkId,
            qty: orderQty,
        }),
    });

    const data = await res.json();
    if (res.ok) {
        outputBox.textContent = `purchased ${orderQty} of ${data.order.drinkName}. remaining stock is ${data.remainingStocks}. total order is ${data.order.total}`;
    } else {
        outputBox.textContent = `Status: ${res.status} - ${data.error}`;
    }

    orderDrinkIdInput.value = "";
    orderQtyInput.value = "";
};