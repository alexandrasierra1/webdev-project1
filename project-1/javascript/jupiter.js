function calculateJupiterWeight() {
    // Get the weight input value and the result element
    const weight = document.getElementById("earthWeight").value;

    // Get the result element to display the calculated weight on Jupiter
    const result = document.getElementById("jupiterResult");

    // Validate the input weight to ensure it's a positive number
    if (weight === "" || weight < 0) {
        // If the input is empty or negative, display an error message
        result.textContent = "Please enter a valid weight";
        return;
    }

    // Calculate the weight on Jupiter using the conversion factor (1 Earth weight = 2.34 Jupiter weight)
    const jupiterWeight = weight * 2.34;
    
    // Display the calculated weight on Jupiter, formatted to one decimal place
    result.textContent =
        "You would weigh about " + jupiterWeight.toFixed(1) + " lbs on Jupiter!";
}
