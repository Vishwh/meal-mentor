const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(cors());

// Paths for the user and recipe databases (JSON files)
const USERS_DB = './users.json';
const RECIPES_DB = './recipes.json';

// Helper: Read users from the database
function readUsers() {
    try {
        if (!fs.existsSync(USERS_DB)) fs.writeFileSync(USERS_DB, JSON.stringify([]));
        return JSON.parse(fs.readFileSync(USERS_DB));
    } catch (error) {
        console.error('Error reading users database:', error);
        throw new Error('Failed to read users database');
    }
}

// Helper: Write users to the database
function writeUsers(users) {
    try {
        fs.writeFileSync(USERS_DB, JSON.stringify(users, null, 2));
    } catch (error) {
        console.error('Error writing users database:', error);
        throw new Error('Failed to write users database');
    }
}

// Helper: Read recipes from the database
function readRecipes() {
    try {
        if (!fs.existsSync(RECIPES_DB)) fs.writeFileSync(RECIPES_DB, JSON.stringify([]));
        return JSON.parse(fs.readFileSync(RECIPES_DB));
    } catch (error) {
        console.error('Error reading recipes database:', error);
        throw new Error('Failed to read recipes database');
    }
}

// Helper: Write recipes to the database
function writeRecipes(recipes) {
    try {
        fs.writeFileSync(RECIPES_DB, JSON.stringify(recipes, null, 2));
    } catch (error) {
        console.error('Error writing recipes database:', error);
        throw new Error('Failed to write recipes database');
    }
}

// Global variable to store the logged-in user
let currentUser = null;  // This will store the currently logged-in user

// Signup endpoint
app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;
    const users = readUsers();

    if (users.some(user => user.email === email)) {
        return res.status(400).json({ message: 'User already exists' });
    }

    users.push({ name, email, password }); // Note: Plain text passwords should be hashed in production
    writeUsers(users);

    res.status(201).json({ message: 'Signup successful' });
});

// Login endpoint
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const users = readUsers();

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Set currentUser to the logged-in user
    currentUser = user;  // Store the logged-in user's data

    res.status(200).json({ message: 'Login successful' });
});

// Profile endpoint to get the current user's details
app.get('/profile', (req, res) => {
    if (!currentUser) {
        return res.status(401).json({ message: 'No user logged in' });
    }

    // Send back the logged-in user's profile data (name and email)
    res.status(200).json({
        name: currentUser.name,
        email: currentUser.email
    });
});

// Endpoint to add a new recipe
app.post('/api/recipes', (req, res) => {
    const { name, image, ingredients, instructions, video } = req.body;

    // Validate required fields
    if (!name || !image || !ingredients || !instructions || !video) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
        // Read the existing recipes
        const recipes = readRecipes();

        // Create a new recipe object
        const newRecipe = {
            name,
            image,
            ingredients,  // Already an array from the frontend
            instructions, // Already an array from the frontend
            video
        };

        // Add the new recipe to the array
        recipes.push(newRecipe);

        // Write the updated recipes list back to the file
        writeRecipes(recipes);

        // Send success response
        res.status(201).json({ message: 'Recipe saved successfully!' });
    } catch (error) {
        console.error('Error saving recipe:', error); // Log the error for debugging
        res.status(500).json({ message: 'Error saving recipe', error: error.message });
    }
});

// Endpoint to get all recipes
app.get('/api/recipes', (req, res) => {
    try {
        const recipes = readRecipes();
        res.status(200).json(recipes);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching recipes', error: error.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
