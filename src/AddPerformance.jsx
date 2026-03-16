import { useState, useRef, useEffect } from "react";
import "./AddPerformance.css";

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function getDaysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
function getFirstDay(y, m) { let d = new Date(y, m, 1).getDay(); return d === 0 ? 6 : d - 1; }

export default function AddPerformance({ onNavigate }) {
  const today = new Date();
  const [calYear,  setCalYear]  = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selDay,   setSelDay]   = useState(today.getDate());
  const [selMonth, setSelMonth] = useState(today.getMonth());
  const [selYear,  setSelYear]  = useState(today.getFullYear());
  const [dropOpen, setDropOpen] = useState(false);
  const [occupied, setOccupied] = useState("");
  const [revenue,  setRevenue]  = useState("");
  const [submitted,setSubmitted]= useState(false);
  const dropRef = useRef(null);

  const pad = n => String(n).padStart(2,"0");
  const displayDate = `${pad(selDay)}/${pad(selMonth+1)}/${selYear}`;
  const selectedLabel = `${MONTHS[selMonth]} ${selDay}, ${selYear}`;

  useEffect(() => {
    const h = e => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const prevMonth = () => { if (calMonth===0){setCalMonth(11);setCalYear(y=>y-1);}else setCalMonth(m=>m-1); };
  const nextMonth = () => { if (calMonth===11){setCalMonth(0);setCalYear(y=>y+1);}else setCalMonth(m=>m+1); };
  const prevYear  = () => setCalYear(y=>y-1);
  const nextYear  = () => setCalYear(y=>y+1);

  const pickDay = (day, close) => {
    setSelDay(day); setSelMonth(calMonth); setSelYear(calYear);
    if (close) setDropOpen(false);
  };

  const renderGrid = (close) => {
    const dim = getDaysInMonth(calYear, calMonth);
    const fd  = getFirstDay(calYear, calMonth);
    const total = Math.ceil((fd + dim) / 7) * 7;
    return Array.from({length: total}).map((_, i) => {
      const day   = i - fd + 1;
      const valid = day >= 1 && day <= dim;
      const isSel = valid && day===selDay && calMonth===selMonth && calYear===selYear;
      const isTod = valid && day===today.getDate() && calMonth===today.getMonth() && calYear===today.getFullYear();
      const isWk  = valid && (i%7===5 || i%7===6);
      return (
        <button key={i} type="button"
          className={["ap-day", !valid?"ap-empty":"", isSel?"ap-sel":"", isTod&&!isSel?"ap-today":"", valid&&isWk&&!isSel?"ap-wk":""].join(" ")}
          onClick={() => valid && pickDay(day, close)} disabled={!valid}>
          {valid ? day : ""}
        </button>
      );
    });
  };

  const CalNav = ({onPY, onPM, onNM, onNY, year, month}) => (
    <div className="ap-cal-head">
      <button type="button" className="ap-cn" onClick={onPY}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/></svg>
      </button>
      <button type="button" className="ap-cn" onClick={onPM}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <div className="ap-cal-label"><span className="ap-cal-m">{MONTHS[month]}</span><span className="ap-cal-y">{year}</span></div>
      <button type="button" className="ap-cn" onClick={onNM}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
      <button type="button" className="ap-cn" onClick={onNY}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/></svg>
      </button>
    </div>
  );

  return (
    <div className="ap-page">
      <div className="ap-orb ap-orb1"/><div className="ap-orb ap-orb2"/><div className="ap-grid"/>

      <nav className="ap-nav">
        <div className="ap-logo">
          <div className="ap-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h3l3-7 4 14 3-9 2 5 2-3h3"/></svg></div>
          <div><span className="ap-logo-text">PULSE</span><span className="ap-logo-sub">Insights into growth</span></div>
        </div>
        <div className="ap-nav-links">
          <button className="ap-nav-link" onClick={()=>onNavigate("dashboard")}>Dashboard</button>
          <button className="ap-nav-link ap-active">Add Performance</button>
          <button className="ap-nav-link" onClick={() => onNavigate("compare")}>Compare</button>
        </div>
        <button className="ap-logout" onClick={()=>onNavigate("login")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          <span>Logout</span>
        </button>
      </nav>

      <main className="ap-main">
        <div className="ap-card">
          <div className="ap-card-head">
            <div className="ap-badge"><span className="ap-dot"/>Daily Entry</div>
            <h1 className="ap-title">Add Daily Performance</h1>
            <p className="ap-sub">Enter your hotel's daily occupancy and revenue data.</p>
          </div>

          <form onSubmit={e=>{e.preventDefault();setSubmitted(true);setTimeout(()=>setSubmitted(false),3000);}}>

            {/* Date — clickable dropdown */}
            <div className="ap-field" ref={dropRef}>
              <label>Date <span className="ap-req">*</span></label>
              <button type="button" className={`ap-date-btn${dropOpen?" ap-date-open":""}`} onClick={()=>setDropOpen(!dropOpen)}>
                <span className="ap-fi-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                </span>
                <span className="ap-date-val">{displayDate}</span>
                <span className="ap-date-chev" style={{transform:dropOpen?"rotate(180deg)":"rotate(0deg)"}}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </span>
              </button>

              {dropOpen && (
                <div className="ap-drop-cal">
                  <CalNav onPY={prevYear} onPM={prevMonth} onNM={nextMonth} onNY={nextYear} year={calYear} month={calMonth}/>
                  <div className="ap-day-names">{DAYS.map(d=><div key={d} className={`ap-dn${d==="SAT"||d==="SUN"?" ap-dn-wk":""}`}>{d}</div>)}</div>
                  <div className="ap-grid-days">{renderGrid(true)}</div>
                </div>
              )}
            </div>

            {/* Occupied Rooms */}
            <div className="ap-field">
              <label>Occupied Rooms <span className="ap-req">*</span></label>
              <div className="ap-inp-wrap">
                <span className="ap-fi-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
                </span>
                <input type="number" placeholder="Enter number of occupied rooms" value={occupied} onChange={e=>setOccupied(e.target.value)} required min="0"/>
              </div>
            </div>

            {/* Room Revenue */}
            <div className="ap-field">
              <label>Enter Room Revenue <span className="ap-req">*</span></label>
              <div className="ap-inp-wrap">
                <span className="ap-fi-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </span>
                <input type="number" placeholder="Enter room revenue amount" value={revenue} onChange={e=>setRevenue(e.target.value)} required min="0"/>
              </div>
            </div>

            {/* Add button */}
            <div className="ap-submit-row">
              {submitted && (
                <div className="ap-success">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15"><polyline points="20 6 9 17 4 12"/></svg>
                  Performance added successfully!
                </div>
              )}
              <button type="submit" className="ap-btn-add">
                <span className="ap-shine"/>Add
              </button>
            </div>

            {/* Divider */}
            <div className="ap-divider"/>

            {/* Static full calendar */}
            <div className="ap-static-cal">
              <CalNav onPY={prevYear} onPM={prevMonth} onNM={nextMonth} onNY={nextYear} year={calYear} month={calMonth}/>
              <div className="ap-day-names">{DAYS.map(d=><div key={d} className={`ap-dn${d==="SAT"||d==="SUN"?" ap-dn-wk":""}`}>{d}</div>)}</div>
              <div className="ap-grid-days ap-grid-days-lg">{renderGrid(false)}</div>
            </div>

            {/* Data info box */}
            <div className="ap-data-box">
              <div className="ap-data-title">Data for {selectedLabel}</div>
              <div className="ap-data-msg">No data available for this date.</div>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}
