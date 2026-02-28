import React from "react";
import "./CategoryFilter.css";

const CategoryFilter = ({ fetchNews }) => {
  const categories = ["business", "technology", "sports", "health"];

  return (
    <div className="category-tabs">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => fetchNews(cat)}
          className="tab-btn"
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;