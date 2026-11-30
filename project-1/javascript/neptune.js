function toggleNeptuneSpin() {
    // get the Neptune image, button, and message elements
    let planet = document.getElementById("spinningNeptune");
    let button = document.querySelector("#neptune .neptune-animation button");
    let message = document.getElementById("neptune-message");

    // toggle the "spinning" class on the Neptune image to start or stop the spinning animation
    planet.classList.toggle("spinning");

    // update the button text and message based on whether Neptune is spinning or not
    if (planet.classList.contains("spinning")) {

        // if the "spinning" class is present, update the button text and message to indicate that Neptune is spinning
        button.textContent = "Stop Spinning";

        // update the message to indicate that Neptune is spinning
        message.textContent = "Neptune is spinning!";
    } else {
        // if the "spinning" class is not present, update the button text and message to indicate that Neptune is not spinning
        button.textContent = "Spin Neptune";

        // update the message to indicate that Neptune is not spinning
        message.textContent = "Click the button to make Neptune spin!";
    }
}