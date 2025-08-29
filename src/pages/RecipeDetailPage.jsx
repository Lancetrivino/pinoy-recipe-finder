import { useParams, Link } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { FavoritesContext } from "../contexts/FavoritesContext";

export default function RecipeDetailPage() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);

  useEffect(() => {
    fetch("/recipes.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((r) => r.id === parseInt(id));
        setRecipe(found);
      });
  }, [id]);

  if (!recipe)
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    );

  const isFavorite = favorites.some((fav) => fav.id === recipe.id);

  return (
    <div
      className="min-vh-100 d-flex flex-column align-items-center pt-5"
      style={{
        background: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
        backgroundAttachment: "fixed",
        padding: "2rem",
      }}
    >
      {/* Back Button */}
      <div className="align-self-start mb-3">
        <Link
          to="/"
          className="btn d-inline-flex align-items-center gap-2 px-4 py-2 fw-semibold rounded-pill shadow-sm"
          style={{
            background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
            border: "none",
            color: "#333",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 12px rgba(0,0,0,0.15)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
          }}
        >
          ← Back to Home
        </Link>
      </div>

      {/* Recipe Card */}
      <div
        className="card shadow-lg p-4 mb-4 border-0"
        style={{
          maxWidth: "800px",
          width: "100%",
          borderRadius: "1rem",
          background: "rgba(255, 255, 255, 0.75)", // frosted glass
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
      >
        <h2 className="mb-3 fw-bold text-center">{recipe.name}</h2>
        <img
          src={recipe.image}
          alt={recipe.name}
          className="img-fluid rounded mb-4 shadow-sm"
          style={{ borderRadius: "0.75rem" }}
        />

        <h4 className="fw-semibold">📝 Ingredients</h4>
        <ul className="list-group list-group-flush mb-4">
          {recipe.ingredients.map((ing, idx) => (
            <li key={idx} className="list-group-item bg-transparent">
              {ing}
            </li>
          ))}
        </ul>

        <h4 className="fw-semibold">👩‍🍳 Instructions</h4>
        <p>{recipe.instructions}</p>

        {isFavorite ? (
          <button
            className="btn btn-danger mt-3 rounded-pill px-4"
            onClick={() => removeFavorite(recipe.id)}
          >
            ❤️ Remove from Favorites
          </button>
        ) : (
          <button
            className="btn btn-success mt-3 rounded-pill px-4"
            onClick={() => addFavorite(recipe)}
          >
            ⭐ Add to Favorites
          </button>
        )}
      </div>
    </div>
  );
}
