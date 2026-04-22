// Set up the click event for the main blender button
window.onload = function() {
    let goAction = document.getElementById("blend-btn"); 
    
    goAction.onclick = function() {
        // Collect user inputs from the form
        let familyName = document.getElementById("surname").value;
        let selectedFont = document.getElementById("font").value;
        let hexColor = document.getElementById("color").value;
        let sizeValue = document.getElementById("size").value || "16";
        let displayPanel = document.getElementById("output");
        
        // Wipe the display box clean for the new name
        displayPanel.innerHTML = "";
        
        // Determine the positioning mode selected by the user
        let scatterMode = document.getElementById("random").checked;
        let flipMode = document.getElementById("reverse").checked;
        
        // Reverse the string if the reverse option is checked
        if (flipMode) {
            familyName = familyName.split("").reverse().join("");
        }

        // Iterate through each letter to create individual elements
        for (let i = 0; i < familyName.length; i++) {
            let charBox = document.createElement("div");
            charBox.textContent = familyName[i];
            
            // Apply selected styles to the character
            charBox.style.fontFamily = selectedFont;
            charBox.style.color = hexColor;
            charBox.style.fontSize = sizeValue + "px";
            charBox.style.position = "absolute"; 
            
            let horizontal, vertical;

            // Calculate coordinates based on the selected radio button
            if (scatterMode) {
                // Generate coordinates within the specified bounds
                horizontal = Math.floor(Math.random() * 301);
                vertical = Math.floor(Math.random() * 101);
            } else {
                // Place letters at 15px diagonal intervals starting at 15,15
                horizontal = 15 + (i * 15);
                vertical = 15 + (i * 15);
            }

            // Apply the calculated x and y positions
            charBox.style.left = horizontal + "px";
            charBox.style.top = vertical + "px";
            
            // Add the character to the output container
            displayPanel.appendChild(charBox);
        }
    };
};

// Updates existing letters with new colors or sizes without re-blending
function applyStyle() {
    let tint = document.getElementById("color").value;
    let dimension = document.getElementById("size").value;
    let characters = document.querySelectorAll("#output div");

    // Loop through every character currently in the box and apply style changes
    for (let i = 0; i < characters.length; i++) {
        characters[i].style.color = tint;
        characters[i].style.fontSize = dimension + "px";
    }
}