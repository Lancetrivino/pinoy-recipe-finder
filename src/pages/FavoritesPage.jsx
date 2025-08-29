import { useContext } from "react";
import { FavoritesContext } from "../contexts/FavoritesContext";
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="container">
      {/* Back Button with Design */}
      <div className="mb-4 text-start mt-4">
        <Link
          to="/"
          className="btn"
          style={{
            background: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)",
            border: "none",
            borderRadius: "50px",
            padding: "0.5rem 1.5rem",
            fontWeight: "600",
            color: "#fff",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            transition: "all 0.3s ease-in-out",
          }}
          onMouseEnter={(e) =>
            (e.target.style.boxShadow = "0 6px 12px rgba(0,0,0,0.2)")
          }
          onMouseLeave={(e) =>
            (e.target.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)")
          }
        >
          Back to Home
        </Link>
      </div>

      <h2 className="mb-4 text-center">❤️ My Favorite Recipes</h2>

      {favorites.length === 0 ? (
        <div className="alert custom-alert text-center">
          You haven’t added any favorites yet.
        </div>
      ) : (
        <div className="row">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
