import { useEffect, useRef, useState } from "react";
import { Chart, registerables } from "chart.js";
import "./Dashboard.css";

Chart.register(...registerables);

const HOTELS = ["Best Western\nGulberg Lahore","Ramada by Wyndham\nGulberg II","Park Lane\nHotel","Nine Tree Luxury\nHotel & Suites","The Nishat\nHotel"];
const MPI = [145, 80, 62, 145, 65];
const ARI = [75, 105, 88, 75, 75];
const RGI = [120, 83, 55, 120, 122];

export default function Dashboard({ onNavigate }) {
  const chartRef      = useRef(null);
  const chartInstance = useRef(null);
  const [chartType, setChartType]   = useState("bar");
  const [dropOpen, setDropOpen]     = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const h = e => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  useEffect(() => {
    if (chartInstance.current) chartInstance.current.destroy();

    const isBar = chartType === "bar";

    chartInstance.current = new Chart(chartRef.current, {
      type: isBar ? "bar" : "line",
      data: {
        labels: HOTELS,
        datasets: [
          {
            label: "MPI", data: MPI,
            backgroundColor: isBar ? "rgba(0,212,170,0.75)" : "rgba(0,212,170,0.08)",
            borderColor: "rgba(0,212,170,1)",
            borderWidth: isBar ? 1 : 2.5,
            borderRadius: isBar ? 6 : 0,
            borderSkipped: false,
            tension: 0.4, pointRadius: isBar ? 0 : 4,
            pointBackgroundColor: "rgba(0,212,170,1)", fill: false,
          },
          {
            label: "ARI", data: ARI,
            backgroundColor: isBar ? "rgba(139,92,246,0.75)" : "rgba(139,92,246,0.08)",
            borderColor: "rgba(139,92,246,1)",
            borderWidth: isBar ? 1 : 2.5,
            borderRadius: isBar ? 6 : 0,
            borderSkipped: false,
            tension: 0.4, pointRadius: isBar ? 0 : 4,
            pointBackgroundColor: "rgba(139,92,246,1)", fill: false,
          },
          {
            label: "RGI", data: RGI,
            backgroundColor: isBar ? "rgba(255,92,122,0.75)" : "rgba(255,92,122,0.08)",
            borderColor: "rgba(255,92,122,1)",
            borderWidth: isBar ? 1 : 2.5,
            borderRadius: isBar ? 6 : 0,
            borderSkipped: false,
            tension: 0.4, pointRadius: isBar ? 0 : 4,
            pointBackgroundColor: "rgba(255,92,122,1)", fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "rgba(13,17,48,0.95)",
            borderColor: "rgba(255,255,255,0.10)",
            borderWidth: 1, titleColor: "#fff",
            bodyColor: "rgba(255,255,255,0.70)",
            padding: 12, cornerRadius: 10,
          },
        },
        scales: {
          x: {
            grid: { color: "rgba(255,255,255,0.04)" },
            ticks: { color: "rgba(255,255,255,0.40)", font: { size: 10, family: "'Inter',sans-serif" } },
            border: { color: "rgba(255,255,255,0.07)" },
          },
          y: {
            grid: { color: "rgba(255,255,255,0.06)" },
            ticks: { color: "rgba(255,255,255,0.40)", font: { size: 11, family: "'Inter',sans-serif" } },
            border: { color: "rgba(255,255,255,0.07)" },
            min: 0, max: 180,
          },
        },
      },
    });
    return () => chartInstance.current?.destroy();
  }, [chartType]);

  return (
    <div className="db-page">
      <div className="db-orb db-orb1" />
      <div className="db-orb db-orb2" />
      <div className="db-grid" />

      <nav className="db-nav">
        <div className="db-logo">
          <div className="db-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12h3l3-7 4 14 3-9 2 5 2-3h3" />
            </svg>
          </div>
          <div>
            <span className="db-logo-text">PULSE</span>
            <span className="db-logo-sub">Insights into growth</span>
          </div>
        </div>
        <div className="db-nav-links">
          <button className="db-nav-link db-active">Dashboard</button>
          <button className="db-nav-link" onClick={() => onNavigate("addperformance")}>Add Performance</button>
          <button className="db-nav-link" onClick={() => onNavigate("compare")}>Compare</button>
        </div>
        <button className="db-logout" onClick={() => onNavigate("login")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span>Logout</span>
        </button>
      </nav>

      <div className="db-main">

        {/* Hotel Profile */}
        <div className="db-card db-profile">
          <div className="db-card-header">
            <span className="db-card-title">Hotel Profile</span>
            <button className="db-edit-btn" onClick={() => onNavigate("editprofile")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
          </div>

          <div className="db-hotel-identity">
            <div className="db-avatar">BE</div>
            <div>
              <div className="db-hotel-name">Best Western Premier Hotel Gulberg Lahore</div>
              <div className="db-hotel-badge">
                <svg viewBox="0 0 24 24" fill="currentColor" width="10" height="10">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                5 Star Hotel
              </div>
            </div>
          </div>

          <div className="db-info-list">
            <div className="db-info-item">
              <div className="db-info-icon db-email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <span className="db-info-text">abc@gmail.com</span>
            </div>
            <div className="db-info-item">
              <div className="db-info-icon db-loc">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <span className="db-info-text">110 MM Alam Road Gulberg 3, Gulberg, Lahore, Pakistan</span>
            </div>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="db-card db-perf">
          <div className="db-perf-header">
            <div>
              <div className="db-card-title">Last Performance</div>
              <div className="db-perf-date">2026-02-18</div>
            </div>

            {/* Chart type dropdown */}
            <div className="db-chart-dropdown" ref={dropRef}>
              <button className="db-chart-type" onClick={() => setDropOpen(!dropOpen)}>
                {chartType === "bar" ? "Bar Chart" : "Line Chart"}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="12" height="12"
                  style={{ transform: dropOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>

              {dropOpen && (
                <div className="db-chart-menu">
                  <button
                    className={`db-chart-option${chartType === "bar" ? " db-chart-option-active" : ""}`}
                    onClick={() => { setChartType("bar"); setDropOpen(false); }}
                  >
                    {chartType === "bar" && <span className="db-check">✓</span>}
                    Bar Chart
                  </button>
                  <button
                    className={`db-chart-option${chartType === "line" ? " db-chart-option-active" : ""}`}
                    onClick={() => { setChartType("line"); setDropOpen(false); }}
                  >
                    {chartType === "line" && <span className="db-check">✓</span>}
                    Line Chart
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="db-kpi-row">
            <div className="db-kpi db-mpi"><span className="db-dot" />MPI — Market Penetration</div>
            <div className="db-kpi db-ari"><span className="db-dot" />ARI — Average Rate</div>
            <div className="db-kpi db-rgi"><span className="db-dot" />RGI — Revenue Generation</div>
          </div>

          <div className="db-chart-wrap">
            <canvas ref={chartRef} />
          </div>
        </div>

      </div>
    </div>
  );
}
