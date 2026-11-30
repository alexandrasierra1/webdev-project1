function toggleMercuryDayNight() {
    // get the Mercury image, button, and message elements
    let mercuryImage = document.getElementById("mercury-image");
    let mercuryButton = document.querySelector("#mercury .mercury-nextfact button");
    let mercuryMessage = document.getElementById("mercury-message");

    // toggle the "night" class on the Mercury image to switch between day and night
    mercuryImage.classList.toggle("night");

    // update the button text and message based on whether it's day or night on Mercury
    if (mercuryImage.classList.contains("night")) {

        // if the "night" class is present, update the button text and message for night time
        mercuryButton.textContent = "Switch to Day";
        // update the message to indicate that it's night time on Mercury
        mercuryMessage.textContent = "Night time on Mercury! The planet becomes much colder.";
    } else {
        // if the "night" class is not present, update the button text and message for day time
        mercuryButton.textContent = "Switch to Night";

        // update the message to indicate that it's day time on Mercury
        mercuryMessage.textContent = "Daytime on Mercury! Temperatures can reach 800°F.";
    }
}