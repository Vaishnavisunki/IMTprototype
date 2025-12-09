import React, { useState } from "react";
import "./HistoryPage.css";

export default function HistoryPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const reports = [
    { date: "2025-02-03 14:30", ticker: "AAPL", decision: "Buy" },
    { date: "2025-02-02 10:15", ticker: "TSLA", decision: "Sell" },
    { date: "2025-02-01 20:05", ticker: "GOOGL", decision: "Hold" },
    { date: "2025-01-29 09:10", ticker: "MSFT", decision: "Buy" },
    { date: "2025-02-01 20:05", ticker: "GOOGL", decision: "Hold" },
    { date: "2025-01-29 09:10", ticker: "MSFT", decision: "Buy" },
    { date: "2025-01-28 16:40", ticker: "AAPL", decision: "Sell" },
  ];

  // SEARCH + FILTER
  const filteredReports = reports.filter((r) => {
    const matchesSearch = r.ticker.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || r.decision.toLowerCase() === filter;
    return matchesSearch && matchesFilter;
  });

  // PAGINATION
  const reportsPerPage = 5;
  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);

  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * reportsPerPage,
    currentPage * reportsPerPage
  );

  return (
    <div className="history-container">
      <h1 className="history-title">Trading Report History</h1>
      <p className="history-subtitle">
        Review and download past AI trading reports.
      </p>

      {/* SEARCH + FILTER ROW */}
      <div className="top-bar">
        <input
          className="search-box"
          placeholder="Search ticker..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <div className="filter-buttons">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`buy ${filter === "buy" ? "active" : ""}`}
            onClick={() => setFilter("buy")}
          >
            Buy
          </button>
          <button
            className={`sell ${filter === "sell" ? "active" : ""}`}
            onClick={() => setFilter("sell")}
          >
            Sell
          </button>
          <button
            className={`hold ${filter === "hold" ? "active" : ""}`}
            onClick={() => setFilter("hold")}
          >
            Hold
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Asset</th>
              <th>Decision</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedReports.map((r, i) => (
              <tr key={i}>
                <td>{r.date}</td>
                <td>{r.ticker}</td>

                <td>
                  <span className={`tag ${r.decision.toLowerCase()}`}>
                    {r.decision}
                  </span>
                </td>

                <td>
                  <button className="view-btn">View</button>
                  <button className="download-btn">Download</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`page ${currentPage === i + 1 ? "active" : ""}`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
