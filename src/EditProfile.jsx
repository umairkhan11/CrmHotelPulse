import { useState, useRef, useEffect } from "react";
import "./EditProfile.css";

const CITIES = ["Karachi","Lahore","Islamabad","Rawalpindi","Faisalabad","Multan","Peshawar","Quetta","Sialkot","Gujranwala"];
const ALL_COMPETITORS = [
  "Ramada by Wyndham Lahore Gulberg II",
  "The Nishat Hotel",
  "Park Lane Hotel",
  "Nine Tree Luxury Hotel & Suites Lahore",
  "Avari Hotel Lahore",
  "Pearl Continental Hotel Lahore",
  "Sunfort Hotel Lahore",
  "Hotel One Lahore",
  "Holiday Inn Lahore",
  "Luxus Grand Hotel Lahore",
];

export default function EditProfile({ onNavigate }) {
  const [form, setForm] = useState({
    hotelName: "Best Western Premier Hotel Gulberg Lahore",
    numberOfRooms: "65",
    starRating: "4",
    address: "110 MM Alam Road Gulberg 3",
    area: "Gulberg",
    poBox: "54660",
    city: "Lahore",
    country: "Pakistan",
    contactName: "Naeem",
    contactEmail: "abc@gmail.com",
    designation: "GM",
    phone: "+92 123-4567891",
  });
  const [competitors, setCompetitors] = useState([
    "Ramada by Wyndham Lahore Gulberg II",
    "The Nishat Hotel",
    "Park Lane Hotel",
    "Nine Tree Luxury Hotel & Suites Lahore",
  ]);
  const [compOpen, setCompOpen]     = useState(false);
  const [cityOpen, setCityOpen]     = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [saved, setSaved]           = useState(false);
  const compRef = useRef(null);
  const cityRef = useRef(null);

  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  // Close dropdowns on outside click
  useEffect(() => {
    const h = e => {
      if (compRef.current && !compRef.current.contains(e.target)) setCompOpen(false);
      if (cityRef.current && !cityRef.current.contains(e.target)) setCityOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const handleImage = e => {
    const file = e.target.files[0];
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  const toggleComp = name => {
    setCompetitors(prev =>
      prev.includes(name) ? prev.filter(c => c !== name) : [...prev, name]
    );
  };
  const removeComp = name => setCompetitors(prev => prev.filter(c => c !== name));
  const truncate = (s, n) => s.length > n ? s.slice(0, n) + "..." : s;

  const handleSubmit = e => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => { setSaved(false); onNavigate("dashboard"); }, 1800);
  };

  return (
    <div className="ep-page">
      <div className="ep-orb ep-orb1"/><div className="ep-orb ep-orb2"/><div className="ep-grid"/>

      {/* Navbar */}
      <nav className="ep-nav">
        <div className="ep-logo">
          <div className="ep-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12h3l3-7 4 14 3-9 2 5 2-3h3"/>
            </svg>
          </div>
          <div><span className="ep-logo-text">PULSE</span><span className="ep-logo-sub">Insights into growth</span></div>
        </div>
        <div className="ep-nav-links">
          <button className="ep-nav-link" onClick={() => onNavigate("dashboard")}>Dashboard</button>
          <button className="ep-nav-link" onClick={() => onNavigate("addperformance")}>Add Performance</button>
          <button className="ep-nav-link" onClick={() => onNavigate("compare")}>Compare</button>
        </div>
        <button className="ep-logout" onClick={() => onNavigate("login")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span>Logout</span>
        </button>
      </nav>

      <main className="ep-main">
        <div className="ep-card">
          <div className="ep-card-head">
            <div className="ep-badge"><span className="ep-dot"/>Edit Profile</div>
            <h1 className="ep-title">Edit Profile</h1>
            <p className="ep-sub">Update your hotel information and contact details.</p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* ── Hotel Info ── */}
            <div className="ep-section">Hotel Information</div>
            <div className="ep-grid2">

              <div className="ep-field">
                <label>Hotel Name <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span>
                  <input type="text" value={form.hotelName} onChange={set("hotelName")} required/>
                </div>
              </div>

              <div className="ep-field">
                <label>Number of Rooms <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg></span>
                  <input type="number" value={form.numberOfRooms} onChange={set("numberOfRooms")} required min="1"/>
                </div>
              </div>

              <div className="ep-field">
                <label>Star Rating <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>
                  <input type="number" value={form.starRating} onChange={set("starRating")} required min="1" max="7"/>
                </div>
              </div>

              <div className="ep-field">
                <label>Address <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
                  <input type="text" value={form.address} onChange={set("address")} required/>
                </div>
              </div>

              <div className="ep-field">
                <label>Area <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/></svg></span>
                  <input type="text" value={form.area} onChange={set("area")} required/>
                </div>
              </div>

              <div className="ep-field">
                <label>PO Box <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></span>
                  <input type="text" value={form.poBox} onChange={set("poBox")} required/>
                </div>
              </div>

              {/* City — custom dropdown */}
              <div className="ep-field" ref={cityRef}>
                <label>City <span className="ep-req">*</span></label>
                <button type="button" className={`ep-sel-btn${cityOpen?" ep-sel-open":""}`} onClick={() => setCityOpen(!cityOpen)}>
                  <span className="ep-fi ep-fi-abs">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </span>
                  <span className="ep-sel-val">{form.city}</span>
                  <span className="ep-sel-chev" style={{transform:cityOpen?"rotate(180deg)":"rotate(0deg)"}}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                  </span>
                </button>
                {cityOpen && (
                  <div className="ep-dropdown">
                    {CITIES.map(c => (
                      <button key={c} type="button"
                        className={`ep-drop-opt${form.city===c?" ep-drop-active":""}`}
                        onClick={() => { setForm(p=>({...p,city:c})); setCityOpen(false); }}>
                        <span className="ep-drop-check">{form.city===c?"✓":""}</span>
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="ep-field">
                <label>Country</label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
                  <input type="text" value={form.country} onChange={set("country")}/>
                </div>
              </div>
            </div>

            {/* ── Hotel Contact ── */}
            <div className="ep-section">Hotel Contact</div>
            <div className="ep-grid2">
              <div className="ep-field">
                <label>Contact Name <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
                  <input type="text" value={form.contactName} onChange={set("contactName")} required/>
                </div>
              </div>
              <div className="ep-field">
                <label>Contact Email <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>
                  <input type="email" value={form.contactEmail} onChange={set("contactEmail")} required/>
                </div>
              </div>
              <div className="ep-field">
                <label>Designation <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg></span>
                  <input type="text" value={form.designation} onChange={set("designation")} required/>
                </div>
              </div>
              <div className="ep-field">
                <label>Phone <span className="ep-req">*</span></label>
                <div className="ep-wrap">
                  <span className="ep-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.5a16 16 0 0 0 6.08 6.08l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
                  <input type="tel" value={form.phone} onChange={set("phone")} required/>
                </div>
              </div>
            </div>

            {/* ── Hotel Profile Image ── */}
            <div className="ep-field" style={{marginTop:"4px"}}>
              <label>Hotel Profile Image</label>
              <label className="ep-upload" htmlFor="ep-img">
                {imagePreview
                  ? <img src={imagePreview} alt="preview" className="ep-img-preview"/>
                  : <>
                      <svg className="ep-upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                      </svg>
                      <span className="ep-upload-text">Click to Select Image</span>
                      <span className="ep-upload-hint">PNG, JPG, WEBP up to 5MB</span>
                    </>
                }
              </label>
              <input id="ep-img" type="file" accept="image/*" onChange={handleImage} style={{display:"none"}}/>
            </div>

            {/* ── Competitors ── */}
            <div className="ep-section">Competitors</div>
            <div className="ep-field" ref={compRef}>
              <label>Competitors</label>

              {/* Tags box — click to open dropdown */}
              <div className={`ep-comp-box${compOpen?" ep-comp-box-open":""}`} onClick={() => setCompOpen(!compOpen)}>
                <div className="ep-comp-tags">
                  {competitors.length === 0
                    ? <span className="ep-comp-placeholder">Select competitors...</span>
                    : competitors.map(c => (
                        <span key={c} className="ep-tag">
                          {truncate(c, 26)}
                          <button type="button" className="ep-tag-x"
                            onClick={e => { e.stopPropagation(); removeComp(c); }}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                            </svg>
                          </button>
                        </span>
                      ))
                  }
                </div>
                <span className="ep-comp-chev" style={{transform:compOpen?"rotate(180deg)":"rotate(0deg)"}}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </span>
              </div>

              {/* Dropdown list */}
              {compOpen && (
                <div className="ep-comp-dropdown">
                  <div className="ep-comp-search-hint">
                    {ALL_COMPETITORS.length - competitors.length} more available
                  </div>
                  {ALL_COMPETITORS.map(c => {
                    const isSelected = competitors.includes(c);
                    return (
                      <button key={c} type="button"
                        className={`ep-comp-opt${isSelected?" ep-comp-opt-sel":""}`}
                        onClick={() => toggleComp(c)}>
                        <span className={`ep-comp-chk${isSelected?" ep-comp-chk-on":""}`}>
                          {isSelected
                            ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="12" height="12"><polyline points="20 6 9 17 4 12"/></svg>
                            : null
                          }
                        </span>
                        {c}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* ── Actions ── */}
            <div className="ep-actions">
              <button type="button" className="ep-btn-cancel" onClick={() => onNavigate("dashboard")}>Cancel</button>
              <button type="submit" className={`ep-btn-update${saved?" ep-saved":""}`}>
                {saved
                  ? <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="15" height="15"><polyline points="20 6 9 17 4 12"/></svg> Saved!</>
                  : <><span className="ep-shine"/>Update</>
                }
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}
