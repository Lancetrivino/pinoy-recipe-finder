import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../contexts/FavoritesContext";
import { FaHeart } from "react-icons/fa";

export default function Header() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <header
      className="navbar navbar-expand-sm shadow-sm sticky-top"
      style={{
        background:
          "linear-gradient(135deg, #8b0000 0%, #ff7e5f 50%, #feb47b 100%)",
        transition: "all 0.3s ease-in-out",
        padding: "0.6rem 0",
      }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center px-4">
        {/* Brand / Logo */}
        <Link
          className="navbar-brand fw-bold d-flex align-items-center gap-2 fs-5"
          to="/"
          style={{
            color: "#fff",
            letterSpacing: "0.5px",
            textDecoration: "none",
            textShadow: "1px 1px 2px rgba(0,0,0,0.2)", // makes text pop
          }}
        >
          Filipino Cookbook
        </Link>

        {/* Nav Links */}
        <ul className="navbar-nav d-flex flex-row gap-4 me-2">
          <li className="nav-item">
            <Link
              className="nav-link fw-medium"
              to="/"
              style={{
                color: "#fff",
                fontSize: "0.95rem",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#ffd700")}
              onMouseLeave={(e) => (e.target.style.color = "#fff")}
            >
              Home
            </Link>
          </li>
          <li className="nav-item position-relative">
            <Link
              className="nav-link fw-medium d-flex align-items-center gap-1"
              to="/favorites"
              style={{
                color: "#fff",
                fontSize: "0.95rem",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#ffd700")}
              onMouseLeave={(e) => (e.target.style.color = "#fff")}
            >
              <FaHeart size={16} /> Favorites
              {favorites.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger text-white">
                  {favorites.length}
                </span>
              )}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
