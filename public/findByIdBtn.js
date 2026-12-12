const drinkIdInput = document.querySelector("#drinkIdInput");
const outputBox = document.querySelector("#outputBox");

export const findById = async () => {
    const id = drinkIdInput.value;
    if (!id) {
        outputBox.textContent = "Enter a valid id number";
        return;
    }

    const res = await fetch(`/drinks/${id}`);
    const data = await res.json();

    outputBox.textContent =
        res.status === 200
            ? `data matched! id: ${data.id} name:${data.name}`
            : `error fetching data: ${data.error}`;
}