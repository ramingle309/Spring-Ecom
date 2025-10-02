import React, { useState, useEffect } from "react";
import axios from "axios";

const Navbar = ({ user, onSelectCategory }) => {
  const backendUrl = "http://localhost:8080";

  // Theme management
  const getInitialTheme = () => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? storedTheme : "light-theme";
  };

  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = ["Laptop", "Headphone", "Mobile", "Electronics", "Toys", "Fashion"];

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleLogout = () => {
    window.location.href = `${backendUrl}/logout`; // Spring Boot logout
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    onSelectCategory && onSelectCategory(category);
  };

  const handleChange = async (value) => {
    setInput(value);
    if (value.length >= 1) {
      setShowSearchResults(true);
      try {
        const response = await axios.get(`${backendUrl}/api/products/search?keyword=${value}`);
        setSearchResults(response.data);
        setNoResults(response.data.length === 0);
      } catch (error) {
        console.error("Error searching:", error);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">My Shop</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link" href="/">Home</a>
              </li>
              {user && (
                <li className="nav-item">
                  <a className="nav-link" href="/add_product">Add Product</a>
                </li>
              )}
             <li className="nav-item dropdown">
           <a
                    className="nav-link dropdown-toggle"
                    href="/"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Categories
                  </a>

                  <ul className="dropdown-menu">
                    {categories.map((category) => (
                      <li key={category}>
                        <button
                          className="dropdown-item"
                          onClick={() => handleCategorySelect(category)}
                        >
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>

  


            </ul>

            {/* Theme toggle */}
            <button className="btn btn-outline-secondary me-3" onClick={toggleTheme}>
              {theme === "dark-theme" ? "🌙" : "☀️"}
            </button>

            {/* Cart */}
            <a href="/cart" className="btn btn-outline-primary me-3">
              🛒 Cart
            </a>

            {/* Search bar */}
            <div className="position-relative">
              <input
                className="form-control"
                type="search"
                placeholder="Search Products..."
                value={input}
                onChange={(e) => handleChange(e.target.value)}
              />
              {showSearchResults && (
                <ul className="list-group position-absolute" style={{ zIndex: 1000, width: "100%" }}>
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <li key={result.id} className="list-group-item">
                        <a href={`/product/${result.id}`} className="search-result-link">
                          {result.name}
                        </a>
                      </li>
                    ))
                  ) : (
                    noResults && (
                      <li className="list-group-item text-muted">No Product with such Name</li>
                    )
                  )}
                </ul>
              )}
            </div>

            {/* User login/logout */}
            <div className="ms-3">
              {user ? (
                <>
                  
                  <button onClick={handleLogout} className="btn btn-outline-danger">
                    Logout
                  </button>
                </>
              ) : (
                <a href="/login" className="btn btn-primary">Login</a>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
