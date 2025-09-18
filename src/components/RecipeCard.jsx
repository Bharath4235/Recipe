import React from "react";
import "./RecipeCard.css";

function RecipeCard({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients,
  dietaryTags
}) {
  // fallback image
  const fallbackImage = "https://via.placeholder.com/300x200?text=No+Image";

  // difficulty colors
  const difficultyColors = {
    Easy: "green",
    Medium: "orange",
    Hard: "red"
  };

  return (
    <div className="recipe-card">
      <img src={image || fallbackImage} alt={name} className="recipe-image" />

      <div className="recipe-content">
        <h2>{name}</h2>
        <p className="description">{description}</p>

        <p><strong>Cooking Time:</strong> {cookingTime} mins</p>
        <p>
          <strong>Difficulty:</strong>{" "}
          <span
            style={{ color: difficultyColors[difficulty] || "black" }}
            className="difficulty"
          >
            {difficulty}
          </span>
        </p>

        {ingredients && ingredients.length > 0 && (
          <div className="ingredients">
            <strong>Ingredients:</strong>
            <ul>
              {ingredients.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {dietaryTags && dietaryTags.length > 0 && (
          <div className="tags">
            {dietaryTags.map((tag, i) => (
              <span key={i} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecipeCard;
