function tiltUranus() {

    // get the Uranus image, button, and message elements
    let uranusImage = document.getElementById("uranus-planet");
    let uranusButton = document.querySelector("#uranus .uranus-text button");
    let uranusMessage = document.getElementById("uranus-message");

    // check if the Uranus image is currently tilted
    if (uranusImage.style.transform === "rotate(90deg)") {
        // if the Uranus image is tilted, reset it to its original position
        uranusImage.style.transform = "rotate(0deg)";
        uranusButton.textContent = "Tilt Uranus";
        uranusMessage.textContent = "Uranus is back to its original position!";

    } else {
        // if the Uranus image is not tilted, tilt it to 90 degrees
        uranusImage.style.transform = "rotate(90deg)";
        uranusButton.textContent = "Reset Tilt";
        uranusMessage.textContent = "Uranus rotates almost completely on its side!";

    }
    
}