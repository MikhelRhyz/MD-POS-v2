
const maxStockInput = document.querySelector("#maxStockInput");
const outputBox = document.querySelector("#outputBox");

export const filterStock = async () => {
    const maxStock = maxStockInput.value;
    const url = maxStock !== "" ? `/drinks?maxStock=${maxStock}` : "/drinks";
    const res = await fetch(url);
    const data = await res.json();
    outputBox.textContent = `Status: ${res.status}\n${JSON.stringify(data, null, 2)}`;
}