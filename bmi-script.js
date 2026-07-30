const height = document.getElementById("height");
const weight = document.getElementById("weight");
const result = document.getElementById("result");

document.getElementById("calculate").addEventListener("click", () => {

    const h = parseFloat(height.value);
    const w = parseFloat(weight.value);

    if (!h || !w || h <= 0 || w <= 0) {
        result.style.display = "block";
        result.innerHTML = "⚠️ Please enter valid height and weight.";
        return;
    }

    const bmi = w / ((h / 100) * (h / 100));

    let status = "";

    if (bmi < 18.5) {
        status = "🔵 Underweight";
    } else if (bmi < 25) {
        status = "🟢 Normal Weight";
    } else if (bmi < 30) {
        status = "🟠 Overweight";
    } else {
        status = "🔴 Obese";
    }

    result.style.display = "block";
    result.innerHTML =
        `Your BMI: <b>${bmi.toFixed(1)}</b><br>${status}`;
});

document.getElementById("reset").addEventListener("click", () => {
    height.value = "";
    weight.value = "";
    result.style.display = "none";
    result.innerHTML = "";
});