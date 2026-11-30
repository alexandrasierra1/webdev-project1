let venusFact = 0; // variable to keep track of the current fact index

// array of facts about Venus
let venusFacts = [
    "Venus is the only planet named after a female deity!",
    "Venus reflects 70% of all the sunlight it receives."
];

function changeVenusFact() {
    // get the Venus message element and update its text content with the current fact
    document.getElementById("venus-message").textContent = venusFacts[venusFact];

    // increment the fact index and wrap around to the beginning if it exceeds the number of facts
    venusFact = (venusFact + 1) % venusFacts.length;
}

