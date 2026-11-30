function calculateMarsAge() {
    // get the age input value and the result element
    const age = document.getElementById("ageInput").value;

    // get the result element to display the calculated age on Mars
    const result = document.getElementById("marsAgeResult");

    // validate the input age to ensure it's a positive number
    if (age === "" || age < 0) {
        // if the input is empty or negative, display an error message
        result.textContent = "Please enter a valid age.";
        return;
    }

    // calculate the age on Mars using the conversion factor (1 Earth year = 1.88 Mars years)
    const marsAge = age /1.88;
    
    // display the calculated age on Mars, formatted to two decimal places
    result.textContent = "Your age on Mars would be approximately " + marsAge.toFixed(2) + " years.";
}