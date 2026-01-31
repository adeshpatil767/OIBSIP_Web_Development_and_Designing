function convertTemp() {
    const tempInput = document.getElementById("temperature").value;
    const unit = document.getElementById("unit").value;
    const result = document.getElementById("result");

    // Validation
    if (tempInput === "" || isNaN(tempInput)) {
        result.textContent = "❌ Please enter a valid number";
        return;
    }

    const temp = parseFloat(tempInput);
    let convertedTemp = "";
    let convertedUnit = "";

    if (unit === "celsius") {
        convertedTemp = (temp * 9/5) + 32;
        convertedUnit = "°F";
    } 
    else if (unit === "fahrenheit") {
        convertedTemp = (temp - 32) * 5/9;
        convertedUnit = "°C";
    }
    else if (unit === "kelvin") {
        convertedTemp = temp - 273.15;
        convertedUnit = "°C";
    }

    result.textContent = `✅ ${convertedTemp.toFixed(2)} ${convertedUnit}`;
}
