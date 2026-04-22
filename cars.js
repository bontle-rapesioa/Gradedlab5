// Array storing all car manufacturer brands for the dropdown list
let manufacturerBrands = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

// Array storing car objects (each object contains car details)
let vintageVehicleRegistry = [
    { name: "Cabriolet", 
      type: "Cars", 
      make: "Ford", 
      img: "ford_cabriolet.png" 
    },
    { name: "Beetle", 
      type: "Classic", 
      make: "VW", 
      img: "vw_beetle.png" 
    },
    { name: "C1", 
      type: "Sedan", 
      make: "Audi", 
      img: "audi_100.png" 
    },
    { name: "Series 2", 
      type: "Vintage", 
      make: "BMW", 
      img: "bmw_507.png" 
    },
    { name: "S-Class", 
      type: "Luxury", 
      make: "Benz", 
      img: "benz_230.png" 
    },
    { name: "Land Cruiser", 
      type: "4x4", 
      make: "Toyota", 
      img: "toyota_fj60.png" 
    }
];

// Variable to store the currently selected random car
let activeCarData;

// Counter to track correct guesses
let successfulGuesses = 0; 

// Counter to track total number of attempts
let totalAttempts = 0;    

// Runs when the page loads
window.onload = function() {

    // Get the dropdown element from HTML
    let brandDropdown = document.getElementById('make-list');

    // Loop through manufacturer brands and add them as options in dropdown
    for (let i = 0; i < manufacturerBrands.length; i++) {

        // Create a new option element
        let brandOption = document.createElement('option');

        // Set the visible text of the option
        brandOption.text = manufacturerBrands[i];

        // Set the value of the option
        brandOption.value = manufacturerBrands[i]; 

        // Add the option to the dropdown
        brandDropdown.add(brandOption);
    }

    // Load the first random car when page starts
    loadNewVehicle();

    // Get the guess button
    let actionBtn = document.getElementById('guess-btn');

    // Enable the button by removing disabled class
    actionBtn.classList.remove('disabled');
    
    // Assign click event to the button
    actionBtn.onclick = handleSubmission;
};

// Function to load and display a random car
function loadNewVehicle() {

    // Generate a random index based on array length
    let randomPick = Math.floor(Math.random() * vintageVehicleRegistry.length);

    // Store selected car in activeCarData
    activeCarData = vintageVehicleRegistry[randomPick];

    // Display car name
    document.getElementById('car-name').innerText = activeCarData.name;

    // Display car type
    document.getElementById('car-type').innerText = activeCarData.type;
    
    // Get image element
    let displayImg = document.getElementById('car-img');

    // Set image source
    displayImg.src = activeCarData.img; 

    // Remove hidden class to make image visible
    displayImg.classList.remove('hidden'); 

    //Gets the guess button
    let actionBtn = document.getElementById('guess-btn');

    //Re-enables the button so the user makes a guess for new car
    actionBtn.disabled = false;

    //Restores button's original appearance
    actionBtn.classList.remove('disabled');
}

// Function executed when user clicks the guess button
function handleSubmission() {

    // Get button and dropdown elements
    let actionBtn = document.getElementById('guess-btn');
    let brandDropdown = document.getElementById('make-list');
    
    // Disable button after click to prevent multiple clicks
    actionBtn.disabled = true;

    //Shows the user that button is disabled
    actionBtn.classList.add('disabled');

    // Get the selected value from dropdown
    let userSelection = brandDropdown.value;

    // Check if selected make matches the car's make
    if (userSelection === activeCarData.make) {

        // Increment correct guesses counter
        successfulGuesses++;

        // Update correct guesses 
        document.getElementById('correct').innerText = successfulGuesses;
    }

    // Increment total attempts
    totalAttempts++;

    // Update total attempts 
    document.getElementById('total').innerText = totalAttempts;

    // Load a new random car after guess
    loadNewVehicle();

    // Re-enable button for next guess
    actionBtn.disabled = false;
}