// get the modal and buttons
const modal = document.getElementById("saturnModal");
const openButton = document.getElementById("saturn-facts-button");
const closeButton = document.getElementById("closeModal");
const closeX = document.getElementById("closeX");

// open the pop-up
openButton.onclick = function() {
    modal.style.display = "flex";
};

// close using the Close button
closeButton.onclick = function() {
    modal.style.display = "none";
};

// close using the X
closeX.onclick = function() {
    modal.style.display = "none";
};

// close when clicking outside the pop-up
modal.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
};
