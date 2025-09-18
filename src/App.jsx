import React from "react";
import RecipeCard from "./components/RecipeCard";
import "./App.css";

function App() {
  const recipes = [
    {
      name: "Spaghetti Carbonara",
      cookingTime: 25,
      difficulty: "Medium",
      description: "Classic Italian pasta with eggs, cheese, pancetta, and pepper.",
      image: "https://bing.com/th?id=OSK.c8741fc3c4a4ca1f95a86b748a7843ce",
      ingredients: ["Spaghetti", "Eggs", "Pancetta", "Parmesan", "Pepper"],
      dietaryTags: ["Gluten"]
    },
    {
      name: "Avocado Toast",
      cookingTime: 10,
      difficulty: "Easy",
      description: "Quick breakfast with smashed avocado on toast.",
      image: "https://bing.com/th?id=OSK.b6ef3beee8e6d3fd6be902a6cab4b3eb",
      ingredients: ["Bread", "Avocado", "Lemon Juice"],
      dietaryTags: ["Vegetarian", "Vegan"]
    },
    {
      name: "Beef Wellington",
      cookingTime: 120,
      difficulty: "Hard",
      description: "Tenderloin wrapped in puff pastry with mushroom duxelles.",
      image: "https://bing.com/th?id=OSK.b6ef3beee8e6d3fd6be902a6cab4b3eb",
      dietaryTags: ["Contains Meat"] // no image, will use fallback
    },
    {
      name: "Vegetable Stir Fry",
      cookingTime: 20,
      difficulty: "Easy",
      description: "Mixed vegetables stir-fried with soy sauce.",
      image: "https://bing.com/th?id=OSK.5d9246b321db8f60df34f15b87771427",
      dietaryTags: ["Vegetarian", "Gluten-Free"]
    }
  ];

  return (
    <div className="app">
      <h1>🍴 Recipe Collection</h1>
      <div className="recipes-grid">
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} {...recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;
