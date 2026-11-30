function toggleInfo() {
    //gets the element with the id 'earthInfo' additional information
    const info = document.getElementById('earthInfo'); 

    //gets the button element with the id 'readMoreBtn'
    const button = document.getElementById('readMoreBtn');

    //checks if the 'earthInfo' element has the class 'hidden'
    if (info.classList.contains('hidden')) {

        //removes the 'hidden' class to show the additional information
        info.classList.remove('hidden'); 

        //changes the button text to 'Read Less' to indicate that clicking it will hide the information
        button.textContent = 'Read Less'; 
    } else {

        //hides the information by adding the 'hidden' class back to the 'earthInfo' element
        info.classList.add('hidden');

        //changes the button text back to 'Read More' to indicate that clicking it will show the information
        button.textContent = 'Read More';
    }
}