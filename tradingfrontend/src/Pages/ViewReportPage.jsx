import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ViewReportPage.css";

export default function ViewReportPage() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchReport() {
    const res = await fetch(`http://localhost:5000/api/history/${id}`);
    const data = await res.json();

    if (data.success) {
      setReport(data.item);
    } else {
      alert("Failed to load report.");
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchReport();
  }, []);

  if (loading) return <h2>Loading report...</h2>;
  if (!report) return <h2>Report not found</h2>;

  // FIX: Extract correct fields from DB document
  const analysts = report.analysts;
  const researcher = report.researcher;
  const trader = report.trader;
  const risk = report.risk;
  const fundManager = report.fundManager;

  return (
    <div className="report-container">
      <h1 className="report-title">{report.ticker} – Full AI Trading Report</h1>
      <p className="report-date">Analysis Date: {report.date}</p>

      {/* FINAL DECISION */}
      <section className="section">
        <h2>Final Decision (Fund Manager)</h2>
        <p><strong>Action:</strong> {fundManager.finalDecision.action}</p>
        <p><strong>Position Size:</strong> {fundManager.finalDecision.positionSize}</p>
        <p><strong>Confidence:</strong> {fundManager.finalDecision.confidence}%</p>
        <p><strong>Reason:</strong> {fundManager.finalDecision.reason}</p>
      </section>

      {/* ANALYST REPORTS */}
      <section className="section">
        <h2>Analyst Reports</h2>

        <h3>Fundamental Analyst</h3>
        <pre className="report-block">{analysts.fundamentalReport}</pre>

        <h3>Sentiment Analyst</h3>
        <pre className="report-block">{analysts.sentimentReport}</pre>

        <h3>News Analyst</h3>
        <pre className="report-block">{analysts.newsReport}</pre>

        <h3>Technical Analyst</h3>
        <pre className="report-block">{analysts.technicalReport}</pre>
      </section>

      {/* RESEARCHER */}
      <section className="section">
        <h2>Researcher Summary</h2>

        <h3>Bullish View</h3>
        <pre className="report-block">{researcher.bullishView}</pre>

        <h3>Bearish View</h3>
        <pre className="report-block">{researcher.bearishView}</pre>

        <h3>Final Summary</h3>
        <pre className="report-block">
{JSON.stringify(researcher.finalSummary, null, 2)}
        </pre>
      </section>

      {/* TRADER */}
      <section className="section">
        <h2>Trader Decision</h2>
        <p><strong>Action:</strong> {trader.action}</p>
        <p><strong>Confidence:</strong> {trader.confidence}</p>
        <p><strong>Position Size:</strong> {trader.positionSize}</p>
        <p><strong>Reason:</strong> {trader.reasoning}</p>
      </section>

      {/* RISK TEAM */}
      <section className="section">
        <h2>Risk Analysis Personas</h2>

        {Object.values(risk).map((p, i) => (
          <div key={i} className="persona-block">
            <h3>{p.persona.toUpperCase()}</h3>
            <p><strong>Action:</strong> {p.action}</p>
            <p><strong>Position Size:</strong> {p.positionSize}</p>
            <p><strong>Confidence:</strong> {p.confidence}</p>
            <p><strong>Notes:</strong> {p.riskNotes}</p>
          </div>
        ))}
      </section>

      {/* FULL FUND MANAGER REPORT */}
      <section className="section">
        <h2>Fund Manager Full Report</h2>
        <pre className="report-block">
{JSON.stringify(fundManager.finalReport, null, 2)}
        </pre>
      </section>

      <button className="back-btn" onClick={() => window.history.back()}>
        ← Back
      </button>
    </div>
  );
}
