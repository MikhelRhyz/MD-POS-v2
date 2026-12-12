const outputBox = document.querySelector("#outputBox");

export const loadBtn = async () => {
    const res = await fetch("/drinks");
    const data = await res.json();
    outputBox.textContent = `Status: ${res.status}\n${JSON.stringify(data, null, 2)}`;
} 