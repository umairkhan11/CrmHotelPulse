import { useEffect, useRef, useState } from "react";
import { Chart, registerables } from "chart.js";
import "./Compare.css";

Chart.register(...registerables);

const HOTELS = ["Best Western\nGulberg","Ramada by\nWyndham II","Park Lane\nHotel","Nine Tree\nLuxury Hotel","The Nishat\nHotel"];
const HOTEL_NAMES = ["Best Western Premier Hotel Gulberg Lahore","Ramada by Wyndham Lahore Gulberg II","Park Lane Hotel","Nine Tree Luxury Hotel & Suites Lahore","The Nishat Hotel"];
const COLORS = ["#F59E0B","#3B82F6","#1F2937","#78716C","#9CA3AF"];

const DATA = {
  "last":    { mpi:[145,80,62,145,65],  ari:[75,105,88,75,75],   rgi:[120,83,55,120,122], pie:{ ms:[28,18,12,22,20], ar:[25,20,15,22,18], rv:[30,16,14,20,20] }, label:"2026-02-18" },
  "7days":   { mpi:[0,0,0,0,0],         ari:[0,0,0,0,0],         rgi:[0,0,0,0,0],         pie:{ ms:[0,0,0,0,0], ar:[0,0,0,0,0], rv:[0,0,0,0,0] }, label:"Last 7 Days" },
  "30days":  { mpi:[130,90,70,138,80],  ari:[80,110,90,80,85],   rgi:[110,88,60,115,118], pie:{ ms:[26,20,13,21,20], ar:[24,22,14,21,19], rv:[28,18,13,21,20] }, label:"Last 30 Days" },
  "year":    { mpi:[140,85,65,142,70],  ari:[78,108,85,78,80],   rgi:[115,86,58,118,120], pie:{ ms:[27,19,12,22,20], ar:[25,21,14,21,19], rv:[29,17,13,21,20] }, label:"Last Year" },
};

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_H = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
function getDIM(y,m){return new Date(y,m+1,0).getDate();}
function getFD(y,m){let d=new Date(y,m,1).getDay();return d===0?6:d-1;}

export default function Compare({ onNavigate }) {
  const [tab, setTab] = useState("last");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const today = new Date();
  const [cal1Year,setCal1Year]=useState(today.getFullYear());
  const [cal1Month,setCal1Month]=useState(today.getMonth()-1<0?11:today.getMonth()-1);
  const [cal2Year,setCal2Year]=useState(today.getFullYear());
  const [cal2Month,setCal2Month]=useState(today.getMonth());
  const [rangeStart,setRangeStart]=useState(null);
  const [rangeEnd,setRangeEnd]=useState(null);
  const [hovDay,setHovDay]=useState(null);
  const dpRef = useRef(null);

  const barRef  = useRef(null);
  const lineRef = useRef(null);
  const pie1Ref = useRef(null);
  const pie2Ref = useRef(null);
  const pie3Ref = useRef(null);
  const barInst  = useRef(null);
  const lineInst = useRef(null);
  const pie1Inst = useRef(null);
  const pie2Inst = useRef(null);
  const pie3Inst = useRef(null);

  const d = DATA[tab] || DATA["last"];

  useEffect(()=>{
    const h=e=>{if(dpRef.current&&!dpRef.current.contains(e.target))setShowDatePicker(false);};
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[]);

  useEffect(()=>{
    if(!barRef.current||!lineRef.current||!pie1Ref.current) return;
    // Bar chart
    if(barInst.current) barInst.current.destroy();
    barInst.current = new Chart(barRef.current,{
      type:"bar",
      data:{
        labels:HOTELS,
        datasets:[
          {label:"MPI",data:d.mpi,backgroundColor:"rgba(0,212,170,0.75)",borderColor:"rgba(0,212,170,1)",borderWidth:1,borderRadius:6,borderSkipped:false},
          {label:"ARI",data:d.ari,backgroundColor:"rgba(139,92,246,0.75)",borderColor:"rgba(139,92,246,1)",borderWidth:1,borderRadius:6,borderSkipped:false},
          {label:"RGI",data:d.rgi,backgroundColor:"rgba(255,92,122,0.75)",borderColor:"rgba(255,92,122,1)",borderWidth:1,borderRadius:6,borderSkipped:false},
        ]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,position:"bottom",labels:{color:"rgba(255,255,255,0.55)",font:{size:11},boxWidth:12,padding:16}},tooltip:{backgroundColor:"rgba(13,17,48,0.95)",borderColor:"rgba(255,255,255,0.10)",borderWidth:1,titleColor:"#fff",bodyColor:"rgba(255,255,255,0.70)",padding:12,cornerRadius:10},title:{display:true,text:`Hotel Performance Index (MPI, ARI, RGI) ${d.label}`,color:"rgba(255,255,255,0.60)",font:{size:11}}},scales:{x:{grid:{color:"rgba(255,255,255,0.04)"},ticks:{color:"rgba(255,255,255,0.40)",font:{size:9}},border:{color:"rgba(255,255,255,0.07)"}},y:{grid:{color:"rgba(255,255,255,0.06)"},ticks:{color:"rgba(255,255,255,0.40)",font:{size:11}},border:{color:"rgba(255,255,255,0.07)"},min:0,max:180}}}
    });
    // Line chart
    if(lineInst.current) lineInst.current.destroy();
    lineInst.current = new Chart(lineRef.current,{
      type:"line",
      data:{
        labels:HOTELS,
        datasets:[
          {label:"MPI",data:d.mpi,borderColor:"rgba(0,212,170,1)",backgroundColor:"rgba(0,212,170,0.08)",borderWidth:2.5,pointBackgroundColor:"rgba(0,212,170,1)",pointRadius:4,tension:0.4,fill:false},
          {label:"ARI",data:d.ari,borderColor:"rgba(139,92,246,1)",backgroundColor:"rgba(139,92,246,0.08)",borderWidth:2.5,pointBackgroundColor:"rgba(139,92,246,1)",pointRadius:4,tension:0.4,fill:false},
          {label:"RGI",data:d.rgi,borderColor:"rgba(255,92,122,1)",backgroundColor:"rgba(255,92,122,0.08)",borderWidth:2.5,pointBackgroundColor:"rgba(255,92,122,1)",pointRadius:4,tension:0.4,fill:false},
        ]
      },
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,position:"bottom",labels:{color:"rgba(255,255,255,0.55)",font:{size:11},boxWidth:12,padding:16}},tooltip:{backgroundColor:"rgba(13,17,48,0.95)",borderColor:"rgba(255,255,255,0.10)",borderWidth:1,titleColor:"#fff",bodyColor:"rgba(255,255,255,0.70)",padding:12,cornerRadius:10}},scales:{x:{grid:{color:"rgba(255,255,255,0.04)"},ticks:{color:"rgba(255,255,255,0.40)",font:{size:9}},border:{color:"rgba(255,255,255,0.07)"}},y:{grid:{color:"rgba(255,255,255,0.06)"},ticks:{color:"rgba(255,255,255,0.40)",font:{size:11}},border:{color:"rgba(255,255,255,0.07)"},min:0,max:180}}}
    });
    // Pie charts
    const pieCfg=(data,title)=>({type:"pie",data:{labels:HOTEL_NAMES,datasets:[{data,backgroundColor:COLORS,borderWidth:2,borderColor:"rgba(13,17,48,0.8)"}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,position:"bottom",labels:{color:"rgba(255,255,255,0.55)",font:{size:10},boxWidth:10,padding:8}},title:{display:true,text:title,color:"rgba(255,255,255,0.60)",font:{size:11},padding:{bottom:12}},tooltip:{backgroundColor:"rgba(13,17,48,0.95)",borderColor:"rgba(255,255,255,0.10)",borderWidth:1,titleColor:"#fff",bodyColor:"rgba(255,255,255,0.70)",padding:10,cornerRadius:10}}}});
    if(pie1Inst.current) pie1Inst.current.destroy();
    if(pie2Inst.current) pie2Inst.current.destroy();
    if(pie3Inst.current) pie3Inst.current.destroy();
    pie1Inst.current = new Chart(pie1Ref.current, pieCfg(d.pie.ms,"Market Share"));
    pie2Inst.current = new Chart(pie2Ref.current, pieCfg(d.pie.ar,"Average Rate"));
    pie3Inst.current = new Chart(pie3Ref.current, pieCfg(d.pie.rv,"Revenue"));
    return()=>{barInst.current?.destroy();lineInst.current?.destroy();pie1Inst.current?.destroy();pie2Inst.current?.destroy();pie3Inst.current?.destroy();};
  },[tab]);

  // Calendar helpers
  const dateKey=(y,m,day)=>`${y}-${String(m+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
  const toDate=(y,m,day)=>new Date(y,m,day);
  const inRange=(y,m,day)=>{
    if(!rangeStart||!rangeEnd) return false;
    const d=toDate(y,m,day); return d>rangeStart&&d<rangeEnd;
  };
  const isStart=(y,m,day)=>rangeStart&&toDate(y,m,day).getTime()===rangeStart.getTime();
  const isEnd=(y,m,day)=>rangeEnd&&toDate(y,m,day).getTime()===rangeEnd.getTime();
  const isHov=(y,m,day)=>{
    if(!rangeStart||rangeEnd) return false;
    const d=toDate(y,m,day); return d>rangeStart&&hovDay&&d<=hovDay;
  };

  const pickDate=(y,m,day)=>{
    const picked=toDate(y,m,day);
    if(!rangeStart||rangeEnd){setRangeStart(picked);setRangeEnd(null);}
    else{if(picked<rangeStart){setRangeStart(picked);setRangeEnd(null);}else{setRangeEnd(picked);}}
  };

  const fmt=(d)=>d?`${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}/${d.getFullYear()}`:"--/--/----";

  const renderCal=(year,month)=>{
    const dim=getDIM(year,month); const fd=getFD(year,month);
    const total=Math.ceil((fd+dim)/7)*7;
    return Array.from({length:total}).map((_,i)=>{
      const day=i-fd+1; const valid=day>=1&&day<=dim;
      const sel=valid&&(isStart(year,month,day)||isEnd(year,month,day));
      const ran=valid&&inRange(year,month,day);
      const hov=valid&&isHov(year,month,day);
      const wk=valid&&(i%7===5||i%7===6);
      const tod=valid&&day===today.getDate()&&month===today.getMonth()&&year===today.getFullYear();
      return(
        <button key={i} type="button"
          className={["cp-day",!valid?"cp-empty":"",sel?"cp-sel":"",ran?"cp-range":"",hov?"cp-hov":"",valid&&wk&&!sel?"cp-wk":"",tod&&!sel?"cp-tod":""].join(" ")}
          onClick={()=>valid&&pickDate(year,month,day)}
          onMouseEnter={()=>valid&&setHovDay(toDate(year,month,day))}
          disabled={!valid}>
          {valid?day:""}
        </button>
      );
    });
  };

  const TABS=[{id:"last",label:"Last Performance"},{id:"7days",label:"Last 7 Days"},{id:"30days",label:"Last 30 Days"},{id:"year",label:"Last Year"},{id:"range",label:"Select Date Range"}];

  return(
    <div className="cp-page">
      <div className="cp-orb cp-orb1"/><div className="cp-orb cp-orb2"/><div className="cp-grid"/>

      <nav className="cp-nav">
        <div className="cp-logo">
          <div className="cp-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h3l3-7 4 14 3-9 2 5 2-3h3"/></svg></div>
          <div><span className="cp-logo-text">PULSE</span><span className="cp-logo-sub">Insights into growth</span></div>
        </div>
        <div className="cp-nav-links">
          <button className="cp-nav-link" onClick={()=>onNavigate("dashboard")}>Dashboard</button>
          <button className="cp-nav-link" onClick={()=>onNavigate("addperformance")}>Add Performance</button>
          <button className="cp-nav-link cp-active">Compare</button>
        </div>
        <button className="cp-logout" onClick={()=>onNavigate("login")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          <span>Logout</span>
        </button>
      </nav>

      <main className="cp-main">
        {/* Filter tabs */}
        <div className="cp-tabs">
          {TABS.map(t=>(
            <div key={t.id} style={{position:"relative"}} ref={t.id==="range"?dpRef:null}>
              <button className={`cp-tab${tab===t.id?" cp-tab-active":""}`}
                onClick={()=>{setTab(t.id);if(t.id==="range")setShowDatePicker(p=>!p);else setShowDatePicker(false);}}>
                {t.id==="range"&&(
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13">
                    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                )}
                {t.label}
              </button>

              {/* Date range picker dropdown */}
              {t.id==="range"&&showDatePicker&&(
                <div className="cp-datepicker">
                  <div className="cp-dp-header">
                    <div className="cp-dp-range-display">
                      <span className="cp-dp-range-label">From</span>
                      <span className="cp-dp-range-val">{fmt(rangeStart)}</span>
                      <span className="cp-dp-arrow">→</span>
                      <span className="cp-dp-range-label">To</span>
                      <span className="cp-dp-range-val">{fmt(rangeEnd)}</span>
                    </div>
                  </div>
                  <div className="cp-dp-cals">
                    {/* Calendar 1 */}
                    <div className="cp-dp-cal">
                      <div className="cp-dp-cal-nav">
                        <button type="button" className="cp-cn" onClick={()=>{if(cal1Month===0){setCal1Month(11);setCal1Year(y=>y-1);}else setCal1Month(m=>m-1);}}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                        </button>
                        <span className="cp-dp-cal-title">{MONTHS[cal1Month]} {cal1Year}</span>
                        <button type="button" className="cp-cn" onClick={()=>{if(cal1Month===11){setCal1Month(0);setCal1Year(y=>y+1);}else setCal1Month(m=>m+1);}}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                        </button>
                      </div>
                      <div className="cp-day-names">{DAYS_H.map(d=><div key={d} className={`cp-dn${d==="SAT"||d==="SUN"?" cp-dn-wk":""}`}>{d}</div>)}</div>
                      <div className="cp-cal-grid">{renderCal(cal1Year,cal1Month)}</div>
                    </div>
                    {/* Calendar 2 */}
                    <div className="cp-dp-cal">
                      <div className="cp-dp-cal-nav">
                        <button type="button" className="cp-cn" onClick={()=>{if(cal2Month===0){setCal2Month(11);setCal2Year(y=>y-1);}else setCal2Month(m=>m-1);}}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                        </button>
                        <span className="cp-dp-cal-title">{MONTHS[cal2Month]} {cal2Year}</span>
                        <button type="button" className="cp-cn" onClick={()=>{if(cal2Month===11){setCal2Month(0);setCal2Year(y=>y+1);}else setCal2Month(m=>m+1);}}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                        </button>
                      </div>
                      <div className="cp-day-names">{DAYS_H.map(d=><div key={d} className={`cp-dn${d==="SAT"||d==="SUN"?" cp-dn-wk":""}`}>{d}</div>)}</div>
                      <div className="cp-cal-grid">{renderCal(cal2Year,cal2Month)}</div>
                    </div>
                  </div>
                  <div className="cp-dp-footer">
                    <button type="button" className="cp-dp-clear" onClick={()=>{setRangeStart(null);setRangeEnd(null);}}>Clear</button>
                    <button type="button" className="cp-dp-apply" onClick={()=>{if(rangeStart&&rangeEnd)setShowDatePicker(false);}}>Apply Range</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bar Chart */}
        <div className="cp-chart-card">
          <div className="cp-chart-label">Hotel Performance Index (MPI, ARI, RGI) {d.label}</div>
          <div className="cp-chart-wrap"><canvas ref={barRef}/></div>
        </div>

        {/* Line Chart */}
        <div className="cp-chart-card">
          <div className="cp-chart-label">Hotel Performance Index (MPI, ARI, RGI) — Line {d.label}</div>
          <div className="cp-chart-wrap"><canvas ref={lineRef}/></div>
        </div>

        {/* Pie Charts */}
        <div className="cp-pie-row">
          <div className="cp-pie-card"><div className="cp-pie-wrap"><canvas ref={pie1Ref}/></div></div>
          <div className="cp-pie-card"><div className="cp-pie-wrap"><canvas ref={pie2Ref}/></div></div>
          <div className="cp-pie-card"><div className="cp-pie-wrap"><canvas ref={pie3Ref}/></div></div>
        </div>
      </main>
    </div>
  );
}
