import React from "react";
import RecipeCard from "./components/RecipeCard";
import "./App.css";

function App() {
  const recipes = [
    {
      name: "Hyderabadi Biryani",
      cookingTime: 60,
      difficulty: "Hard",
      description:
        "A fragrant and flavorful rice dish made with basmati rice, marinated meat, and aromatic spices.",
      image: "https://vismaifood.com/storage/app/uploads/public/980/eb9/ed6/thumb__1200_0_0_0_auto.jpg", // put in public/images/biryani.jpg
      ingredients: ["Basmati Rice", "Chicken/Mutton", "Yogurt", "Spices", "Onions"],
      dietaryTags: ["Non-Vegetarian"]
    },
    {
      name: "Idli",
      cookingTime: 20,
      difficulty: "Easy",
      description:
        "Soft, fluffy steamed rice cakes, a traditional South Indian breakfast dish.",
      image: "https://iamstufft.com/wp-content/uploads/2019/07/IMG_1176.jpg",
      ingredients: ["Rice", "Urad Dal", "Salt", "Fenugreek Seeds"],
      dietaryTags: ["Vegetarian", "Gluten-Free"]
    },
    {
      name: "Rameshwaram Ghee Dosa",
      cookingTime: 25,
      difficulty: "Medium",
      description:
        "A crispy dosa cooked with ghee, served hot with chutney and sambar.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBc7vjji1opNKSkmZwHlAotfNCruz2ouz7vQ&s",
      ingredients: ["Rice", "Urad Dal", "Ghee", "Salt"],
      dietaryTags: ["Vegetarian"]
    },
    {
      name: "Sambar Rice",
      cookingTime: 30,
      difficulty: "Medium",
      description:
        "A comforting South Indian dish made with rice, lentils, tamarind, and vegetables cooked in sambar spices.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrjb1mN6MRmfhinIdsUdD4SaVj23h1QfokaA&s",
      ingredients: ["Rice", "Toor Dal", "Tamarind", "Sambar Powder", "Vegetables"],
      dietaryTags: ["Vegetarian"]
    }
  ];

  return (
    <div className="app">
      <h1>🍴 South Indian Recipe Collection</h1>
      <div className="recipes-grid">
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} {...recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;
