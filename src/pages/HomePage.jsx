import { useState, useEffect } from "react";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";

export default function HomePage() {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("/recipes.json")
      .then((res) => res.json())
      .then((data) => setRecipes(data));
  }, []);

  const filteredRecipes = recipes.filter((r) =>
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fff5e1 0%, #ffe0cc 100%)",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container py-5">
        {/* Page Title */}
        <h1
          className="mb-4 text-center fw-bold"
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: "2.5rem",
            letterSpacing: "1px",
            opacity: 0,
            transform: "translateY(-20px)",
            animation: "fadeSlideIn 1s ease forwards",
            color: "#8b0000", // deep Filipino red
            textShadow: "1px 1px 2px rgba(0,0,0,0.1)", // makes text pop
          }}
        >
          Classic Filipino Recipes
        </h1>

        <style>
          {`
            @keyframes fadeSlideIn {
              from {
                opacity: 0;
                transform: translateY(-20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}
        </style>

        {/* Search Bar (centered) */}
        <div className="row mb-4">
          <div className="col-12 d-flex justify-content-center">
            <div style={{ maxWidth: "400px", width: "100%" }}>
              <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>
          </div>
        </div>

        {/* Recipes Grid */}
        {filteredRecipes.length === 0 ? (
          <div className="alert alert-info text-center">No recipes found.</div>
        ) : (
          <div className="row justify-content-center">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
