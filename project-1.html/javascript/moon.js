function toggleMoonInfo() {

    // get the moon information element and the button element
    let info = document.getElementById("moon-info");
    let button = document.getElementById("moon-button");

    // check if the moon information is currently hidden
    if (info.classList.contains("hidden")) {

        // if the information is hidden, remove the "hidden" class to show it
        info.classList.remove("hidden");

        // change the button text to indicate that clicking it will hide the information
        button.textContent = "Hide Information";
    }
    else {
        // if the information is visible, add the "hidden" class to hide it
        info.classList.add("hidden");

        // change the button text to indicate that clicking it will show the information
        button.textContent = "Show More Information";
    }

}