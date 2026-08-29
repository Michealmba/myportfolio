const hamburgerContainer = document.querySelector('#hamburger');
// Select the drop down box elemnt (the mobile menu that appears when the hamburger is clicked)
const dropdownbox = document.getElementById('dropdownbox');

// selct the exit icon element (used to close the mobile menu)
const exiticon = document.getElementById('exiticon');

// selct all anchor tags inside list items in the mobile navigation container 
const allAnchorTags = document.querySelectorAll('#navconmobile li a');

// check if the hamburger container exist in the DOM
if(hamburgerContainer) {
    // add click event listener to the hamburger container 
    hamburgerContainer.addEventListener('click', function(){
        // show the dropdown box (mobile menu) and reply animation
        dropdownbox.style.display = 'flex';
        dropdownbox.classList.add('animate_rollin')
    })
}

// check if the exit icon exist in the DOM
if(exiticon){
    // add click event listener to the exit icon
    exiticon.addEventListener('click', function(){
        // hide the dropdown box (close the mobile menu) and remove animation
        dropdownbox.style.display = 'none';
        dropdownbox.classList.remove('animate_rollin');
    })
}

// check if there are anchor tags inside the mobile navigation container
if(allAnchorTags){
    // loops through all anchor tags and the event listener to each one
    allAnchorTags.forEach(allAnchorTags => {
    allAnchorTags.addEventListener('click', function(){
        // hide the dropdown box when anchor tag is called (close the menu)
        dropdownbox.style.display = 'none';
    })
    })
}
