function toggleSun() {
    // get the sun element and the message element
    const sun = document.getElementById("sun");
    const message = document.getElementById("sun-message");

    // toggle the "glowing" class on the sun element to start or stop the glowing effect
    sun.classList.toggle("glowing");

    // update the message based on whether the sun is glowing or not
    if (sun.classList.contains("glowing")) {
        message.textContent =
            "The Sun produces energy through nuclear fusion.";
    } else {
        message.textContent =
            "Click on the Sun!";
    }
}
