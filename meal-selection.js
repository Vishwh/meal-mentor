// Add Ingredient to Pantry
document.getElementById('add-ingredient').addEventListener('click', function () {
    let ingredientInput = document.getElementById('ingredient').value;
    if (ingredientInput.trim() !== "") {
        let ul = document.getElementById('ingredient-list');
        let li = document.createElement('li');
        li.textContent = ingredientInput;
        ul.appendChild(li);
        document.getElementById('ingredient').value = ""; // Clear the input field after adding
    } else {
        alert("Please enter a valid ingredient.");
    }
});

// Search Recipe and Redirect
function searchRecipe() {
    let recipeName = document.getElementById('recipe-name').value.trim();
    if (recipeName !== "") {
        // Redirect to recipe-results.html with the recipe name as a query parameter
        window.location.href = "recipe-results.html?recipe=" + encodeURIComponent(recipeName);
    } else {
        alert("Please enter a recipe name to search.");
    }
}

// Function to populate the recipe search field with the selected recipe
function populateSearch(recipeName) {
    // Get the recipe search input field
    const recipeInput = document.getElementById('recipe-name');
    
    // Set the input value to the clicked recipe name
    recipeInput.value = recipeName;
}

// Automatically trigger the search function when the user clicks on a food item
document.querySelectorAll('.food-item').forEach(item => {
    item.addEventListener('click', function () {
        // Get the food name from the clicked item
        let recipeName = item.textContent;
        // Call the populateSearch function to fill in the recipe name input
        populateSearch(recipeName);
        // Trigger search automatically
        searchRecipe();
    });
});
