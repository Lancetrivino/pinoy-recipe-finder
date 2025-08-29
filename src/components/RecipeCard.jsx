import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../contexts/FavoritesContext";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function RecipeCard({ recipe }) {
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);

  const isFavorite = favorites.some((fav) => fav.id === recipe.id);

  return (
    <div className="col-md-4 col-sm-12 mb-5 d-flex justify-content-center">
      <div
        className="recipe-card card border-0 shadow-sm"
        style={{
          width: "100%",                // full width of column
          maxWidth: "450px",            // bigger card width
          minHeight: "250px",           // taller card
          background: "rgba(255, 255, 255, 0.6)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderRadius: "1.5rem",
          boxShadow: "0 10px 24px rgba(0,0,0,0.2)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
          e.currentTarget.style.boxShadow = "0 16px 32px rgba(0,0,0,0.25)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0) scale(1)";
          e.currentTarget.style.boxShadow = "0 10px 24px rgba(0,0,0,0.2)";
        }}
      >
        {/* Recipe Image */}
        <div
          style={{
            overflow: "hidden",
            borderTopLeftRadius: "1.5rem",
            borderTopRightRadius: "1.5rem",
          }}
        >
          <img
            src={recipe.image}
            className="card-img-top"
            alt={recipe.name}
            style={{
              height: "300px", // bigger image
              objectFit: "cover",
              transition: "transform 0.4s ease, filter 0.3s ease",
              borderRadius: "1.5rem 1.5rem 0 0",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.filter = "brightness(90%)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.filter = "brightness(100%)";
            }}
          />
        </div>

        {/* Card Body */}
        <div className="card-body text-center px-4 py-4">
          <h4 className="card-title fw-bold mb-3">{recipe.name}</h4>
          <p className="card-text text-muted mb-4" style={{ fontSize: "1rem" }}>
            Click below for full recipe
          </p>

          <div className="d-flex justify-content-center gap-3">
            {/* View Details */}
            <Link
              to={`/recipe/${recipe.id}`}
              className="btn btn-danger btn-md rounded-pill px-4 py-2"
            >
              View Details
            </Link>

            {/* Add/Remove Favorites */}
            <button
              className="btn btn-outline-danger btn-md rounded-pill px-4 py-2 d-flex align-items-center gap-2"
              onClick={() =>
                isFavorite ? removeFavorite(recipe.id) : addFavorite(recipe)
              }
            >
              {isFavorite ? <FaHeart /> : <FaRegHeart />}
              {isFavorite ? "Remove" : "Favorite"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
