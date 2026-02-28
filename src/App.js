import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NewsCard from "./components/NewsCard";
import CategoryFilter from "./components/CategoryFilter";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

const App = () => {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("general");
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // 🔑 Replace with your real GNews API key
  const GNEWS_API_KEY = "YOUR_GNEWS_KEY";

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://gnews.io/api/v4/search?q=${category}&lang=en&max=9&token=fe4f0f70dd49c317f95f12e1583c5de2`
        );

        const data = await response.json();

        console.log("GNews Response:", data);

        if (data.articles) {
          setNews(data.articles);
        } else {
          setNews([]);
        }
      } catch (error) {
        console.error("Error fetching news:", error);
        setNews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category]);

  return (
    <Router>
      <div className={`app ${darkMode ? "dark-mode" : ""}`}>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="filter-search-panel">
                  <CategoryFilter fetchNews={setCategory} />

                  <div className="search-bar-container">
                    <input
                      type="text"
                      className="search-bar"
                      placeholder="Search news..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                {loading ? (
                  <p>Loading news...</p>
                ) : (
                  <div className="news-container">
                    {news
                      .filter(
                        (article) =>
                          article.title
                            ?.toLowerCase()
                            .includes(searchTerm.toLowerCase()) ||
                          article.description
                            ?.toLowerCase()
                            .includes(searchTerm.toLowerCase())
                      )
                      .map((article, index) => (
                        <NewsCard key={index} article={article} />
                      ))}
                  </div>
                )}
              </>
            }
          />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
};

export default App;

