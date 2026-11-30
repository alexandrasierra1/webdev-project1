function createStars() {
    // get the container element where the stars will be added
    const starsContainer = document.getElementById('stars');
    
    // create 150 stars with random positions and sizes with loop
    for (let i = 0; i < 150; i++) {
        // create a new div element for each star
        const star = document.createElement('div');

        // add the "star" class to the new div element to style it as a star
        star.classList.add('star');

        // set random position for each star using percentage values for left and top
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        const size = Math.random() * 3 + 1; // Random size between 1px and 4px

        // set random size for each star using pixel values for width and height
        star.style.width = size + "px";
        star.style.height = size + "px";

        // append the new star div element to the stars container
        starsContainer.appendChild(star);
    }
}
// calls function to create stars when the page loads
createStars();