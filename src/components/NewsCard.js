import React, { useState } from "react";
import { summarizeArticle } from "../services/geminiService";
import "./NewsCard.css";

const NewsCard = ({ article }) => {
  const [summary, setSummary] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [error, setError] = useState("");

  const handleSummarize = async () => {
    setIsSummarizing(true);
    setError("");

    try {
      const result = await summarizeArticle(
        `${article.title}. ${article.description || ""}`
      );

      setSummary(result);

      // Save to My Summaries in localStorage
      const savedSummaries =
        JSON.parse(localStorage.getItem("summaries")) || [];

      savedSummaries.push({
        title: article.title,
        summary: result,
        date: new Date().toLocaleString(),
      });

      localStorage.setItem("summaries", JSON.stringify(savedSummaries));
    } catch (err) {
      setError("Failed to generate summary. Please try again.");
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="news-card">
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          className="news-image"
        />
      )}

      <h2>{article.title}</h2>

      <p>{article.description}</p>

      <p>
        <strong>Source:</strong> {article.source?.name}
      </p>

      <p>
        <strong>Date:</strong>{" "}
        {article.publishedAt
          ? new Date(article.publishedAt).toLocaleDateString()
          : "N/A"}
      </p>

      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="read-btn"
      >
        Read Full Article
      </a>

      <button
        className="summary-btn"
        onClick={handleSummarize}
        disabled={isSummarizing}
      >
        {isSummarizing ? "Summarizing..." : "Summarise"}
      </button>

      {error && <p className="error">{error}</p>}

      {summary && (
        <div className="summary">
          <h3>Summary:</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
};

export default NewsCard;