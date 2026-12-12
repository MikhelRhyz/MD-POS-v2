const drinkIdInput = document.querySelector("#drinkIdInput");
const outputBox = document.querySelector("#outputBox");

export const loadOrders = async () => {
    let drinkId = Number(drinkIdInput.value);

    if (drinkId < 1 || Number.isNaN(drinkId)) {
        drinkId = undefined;
    }

    const url = drinkId !== undefined ? `/orders?drinkId=${drinkId}` : "/orders";
    const res = await fetch(url);
    const data = await res.json();

    outputBox.textContent = JSON.stringify(data, null, 2);
}