import { useState } from "react";
import "./SignUp.css";

const CITIES = ["Karachi","Lahore","Islamabad","Rawalpindi","Faisalabad","Multan","Peshawar","Quetta","Sialkot","Gujranwala"];

export default function SignUp({ onNavigate }) {
  const [showPassword, setShowPassword] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [form, setForm] = useState({
    email:"",password:"",hotelName:"",numberOfRooms:"",
    starRating:"",address:"",area:"",poBox:"",
    city:"",country:"Pakistan",contactName:"",
    contactEmail:"",designation:"",phone:"+92",
  });
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setImagePreview(URL.createObjectURL(file));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onNavigate("login");
  };

  return (
    <div className="su-page">
      <div className="su-orb su-orb1" />
      <div className="su-orb su-orb2" />
      <div className="su-orb su-orb3" />
      <div className="su-grid" />

      <nav className="su-nav">
        <div className="su-logo">
          <div className="su-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12h3l3-7 4 14 3-9 2 5 2-3h3" />
            </svg>
          </div>
          <div>
            <span className="su-logo-text">PULSE</span>
            <span className="su-logo-sub">Insights into growth</span>
          </div>
        </div>
        <div className="su-nav-btns">
          <button className="su-btn-solid">Sign Up</button>
          <button className="su-btn-outline" onClick={() => onNavigate("login")}>Login</button>
        </div>
      </nav>

      <main className="su-main">
        <div className="su-card">
          <div className="su-card-head">
            <div className="su-badge"><span className="su-dot" />Hotel Registration</div>
            <h1 className="su-title">Create your account</h1>
            <p className="su-sub">Sign up today and start comparing.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="su-section">Account Details</div>
            <div className="su-grid2">
              <div className="su-field">
                <label>Email <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>
                  <input type="email" placeholder="Enter your email" value={form.email} onChange={set("email")} required />
                </div>
              </div>
              <div className="su-field">
                <label>Password <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
                  <input type={showPassword ? "text" : "password"} placeholder="Enter your password" value={form.password} onChange={set("password")} required />
                  <button type="button" className="su-eye" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword
                      ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                      : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    }
                  </button>
                </div>
              </div>
            </div>

            <div className="su-section">Hotel Information</div>
            <div className="su-grid2">
              <div className="su-field">
                <label>Hotel Name <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span>
                  <input type="text" placeholder="Enter hotel name" value={form.hotelName} onChange={set("hotelName")} required />
                </div>
              </div>
              <div className="su-field">
                <label>Number of Rooms <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg></span>
                  <input type="number" placeholder="Enter number of rooms" value={form.numberOfRooms} onChange={set("numberOfRooms")} required min="1" />
                </div>
              </div>
              <div className="su-field">
                <label>Star Rating <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>
                  <input type="number" placeholder="Enter star rating (1–7)" value={form.starRating} onChange={set("starRating")} required min="1" max="7" />
                </div>
              </div>
              <div className="su-field">
                <label>Address <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
                  <input type="text" placeholder="Enter address" value={form.address} onChange={set("address")} required />
                </div>
              </div>
              <div className="su-field">
                <label>Area <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/></svg></span>
                  <input type="text" placeholder="Enter area" value={form.area} onChange={set("area")} required />
                </div>
              </div>
              <div className="su-field">
                <label>PO Box <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></span>
                  <input type="text" placeholder="Enter PO Box" value={form.poBox} onChange={set("poBox")} required />
                </div>
              </div>
              <div className="su-field">
                <label>City <span className="su-req">*</span></label>
                <div className="su-wrap su-sel-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
                  <select value={form.city} onChange={set("city")} required>
                    <option value="" disabled>Select city</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                  <span className="su-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span>
                </div>
              </div>
              <div className="su-field">
                <label>Country</label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span>
                  <input type="text" value={form.country} onChange={set("country")} />
                </div>
              </div>
            </div>

            <div className="su-section">Hotel Contact</div>
            <div className="su-grid2">
              <div className="su-field">
                <label>Contact Name <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
                  <input type="text" placeholder="Enter contact name" value={form.contactName} onChange={set("contactName")} required />
                </div>
              </div>
              <div className="su-field">
                <label>Contact Email <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>
                  <input type="email" placeholder="Enter contact email" value={form.contactEmail} onChange={set("contactEmail")} required />
                </div>
              </div>
              <div className="su-field">
                <label>Designation <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg></span>
                  <input type="text" placeholder="Enter designation" value={form.designation} onChange={set("designation")} required />
                </div>
              </div>
              <div className="su-field">
                <label>Phone <span className="su-req">*</span></label>
                <div className="su-wrap">
                  <span className="su-fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.5a16 16 0 0 0 6.08 6.08l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
                  <input type="tel" placeholder="+92 3XX XXXXXXX" value={form.phone} onChange={set("phone")} required />
                </div>
              </div>
            </div>

            <div className="su-field" style={{marginTop:"20px"}}>
              <label>Hotel Profile Image</label>
              <label className="su-upload" htmlFor="su-img">
                {imagePreview
                  ? <img src={imagePreview} alt="preview" className="su-img-preview" />
                  : <>
                      <svg className="su-upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                      <span className="su-upload-text">Click to select image</span>
                      <span className="su-upload-hint">PNG, JPG, WEBP up to 5MB</span>
                    </>
                }
              </label>
              <input id="su-img" type="file" accept="image/*" onChange={handleImage} style={{display:"none"}} />
            </div>

            <div className="su-actions">
              <p className="su-login-row">
                Already have an account?{" "}
                <a href="#" onClick={e => { e.preventDefault(); onNavigate("login"); }}>Login</a>
              </p>
              <button type="submit" className="su-btn-submit">
                <span className="su-shine" />Sign Up
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
