 "use client";
import { useEffect, useMemo, useState } from "react";

type EventItem = { id: string; time: string; speaker: string; role: string; text: string; kind: string };
type Bill = { id: string; title: string; sponsor: string; stage: string; status: string };
const initialBills: Bill[] = [
  { id: "GW-BILL-2027-001", title: "Road Safety Amendment Bill 2027", sponsor: "Minister for Infrastructure", stage: "Second reading", status: "Under consideration" },
  { id: "GW-BILL-2027-002", title: "Public Services Transparency Bill 2027", sponsor: "Private member", stage: "First reading", status: "Introduced" }
];
const seedEvents: EventItem[] = [
  { id: "e1", time: "10:00", speaker: "The Speaker", role: "Presiding officer", text: "Order. The House will come to order. The sitting is now open.", kind: "procedure" },
  { id: "e2", time: "10:02", speaker: "Clerk of the House", role: "Clerk", text: "The first item of business is Question Time. The Chair recognises the Opposition.", kind: "statement" },
  { id: "e3", time: "10:03", speaker: "Opposition MP — demonstration profile", role: "Opposition", text: "Can the Minister explain what measurable milestones will be used to assess the regional road safety programme, and when those results will be reported to this House?", kind: "question" },
  { id: "e4", time: "10:04", speaker: "Minister for Infrastructure — demonstration profile", role: "Minister", text: "The programme will be assessed against published delivery milestones, safety outcomes and expenditure reporting. I will ensure the department provides the House with a schedule of those measures.", kind: "answer" }
];
const nav = ["Overview", "Live Parliament", "Members", "Parties", "Legislation", "Question Time", "Divisions", "Hansard", "Settings"];
export default function Home() {
  const [tab, setTab] = useState("Overview");
  const [chamber, setChamber] = useState("House of Representatives");
  const [running, setRunning] = useState(false);
  const [events, setEvents] = useState<EventItem[]>(seedEvents);
  const [bills, setBills] = useState(initialBills);
  const [question, setQuestion] = useState("Can the Government explain the delivery milestones for its current infrastructure programme?");
  const [newBill, setNewBill] = useState("");
  const [notice, setNotice] = useState("Demo environment · no real parliamentary sitting has occurred.");
  const [votes, setVotes] = useState<{ayes:number; noes:number; abstentions:number} | null>(null);
  const nextEvent = useMemo(() => events.length + 1, [events.length]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      const lines = [
        ["The Speaker", "Presiding officer", "The Chair reminds members that remarks must be addressed through the Chair.", "procedure"],
        ["Government backbencher — demonstration profile", "Government", "The proposal should be judged on whether it delivers practical improvements for residents, with transparent reporting and clear accountability.", "speech"],
        ["Opposition MP — demonstration profile", "Opposition", "The House is entitled to examine the cost, delivery timetable and evidence supporting the Government's claims.", "speech"],
        ["Independent member — demonstration profile", "Crossbench", "I will consider the proposal on its merits, particularly its effect on local communities and the safeguards in the bill.", "speech"]
      ];
      const line = lines[(events.length + 1) % lines.length];
      setEvents(prev => [...prev, { id: `e${Date.now()}`, time: new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}), speaker: line[0], role: line[1], text: line[2], kind: line[3] }]);
    }, 5000);
    return () => clearInterval(timer);
  }, [running, events.length]);

  function startSitting() {
    setRunning(true); setTab("Live Parliament");
    setNotice("Demo sitting running. Speeches are illustrative fallback content.");
    setEvents(prev => [...prev, { id:`e${Date.now()}`, time:new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}), speaker:"The Speaker", role:"Presiding officer", text:`The ${chamber} is now in session. The Clerk will call the next item of business.`, kind:"procedure" }]);
  }
  function askQuestion() {
    const q = question.trim(); if (!q) return;
    setEvents(prev => [...prev,
      { id:`q${Date.now()}`, time:new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}), speaker:"Member — demonstration profile", role:"Question", text:q, kind:"question" },
      { id:`a${Date.now()}`, time:new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}), speaker:"Relevant portfolio Minister — demonstration profile", role:"Ministerial answer", text:"The Government will address the substance of that question. The department's position, supporting evidence and any outstanding delivery commitments should be entered into the parliamentary record. This demo answer is not an official Greenwick Government statement.", kind:"answer" }
    ]);
  }
  function introduceBill() {
    const title = newBill.trim(); if (!title) return;
    const bill = { id:`GW-BILL-2027-${String(bills.length+1).padStart(3,"0")}`, title, sponsor:"Administrator-created demonstration bill", stage:"First reading", status:"Introduced — demo" };
    setBills(prev => [bill, ...prev]); setNewBill(""); setNotice(`${bill.id} created in the local demo state. Connect PostgreSQL to persist it.`);
  }
  function runDivision() {
    // Deterministic example division, explicitly not a real MP roll-call.
    const result = { ayes: 24, noes: 17, abstentions: 2 };
    setVotes(result); setNotice("Illustrative division only. Replace demo members with verified roster and individual AI decisions before production.");
    setEvents(prev => [...prev, { id:`v${Date.now()}`, time:new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}), speaker:"The Speaker", role:"Division result", text:`On the illustrative division, the question is carried: ${result.ayes} Ayes, ${result.noes} Noes and ${result.abstentions} abstentions.`, kind:"division" }]);
  }
  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="crest">GW</div><div><b>PARLIAMENT</b><small>OF GREENWICK</small></div></div>
      <div className="side-label">PARLIAMENT</div>
      {nav.map(n=><button key={n} className={`nav ${tab===n?"active":""}`} onClick={()=>setTab(n)}><span>{({Overview:"◫","Live Parliament":"◉",Members:"♙",Parties:"⚑",Legislation:"▤","Question Time":"?",Divisions:"☷",Hansard:"▣",Settings:"⚙"} as Record<string,string>)[n]}</span>{n}</button>)}
      <div className="sidebar-bottom"><span className="dot"/> SIMULATION ENVIRONMENT<br/><small>Constitutional rules configurable</small></div>
    </aside>
    <section className="main">
      <header className="topbar"><div><span className="eyebrow">FEDERAL PARLIAMENT</span><h1>{tab}</h1></div><div className="top-actions"><span className="status"><i/> DEMO MODE</span><div className="avatar">A</div></div></header>
      <div className="notice">ⓘ {notice}</div>
      {tab==="Overview" && <>
        <section className="hero"><div><span className="eyebrow light">THE FEDERAL LEGISLATURE</span><h2>Parliamentary<br/>proceedings.</h2><p>A persistent simulation of Greenwick's two-chamber legislature, its members, debates and divisions.</p><button className="primary" onClick={startSitting}>▶ Start a sitting</button></div><div className="hero-mark">GW<span>✦</span></div></section>
        <div className="stats"><Stat label="HOUSE SEATS" value="43" detail="Elected chamber"/><Stat label="MIDDLE HOUSE" value="12*" detail="Proposed configuration"/><Stat label="ACTIVE BILLS" value={String(bills.length)} detail="Local demo records"/><Stat label="SITTING STATUS" value={running?"LIVE":"READY"} detail="Automatic Speaker"/></div>
        <div className="grid two"><section className="panel"><PanelTitle title="Chambers" action="View proceedings" onClick={()=>setTab("Live Parliament")}/><div className="chamber"><div className="chamber-icon">⌂</div><div><b>House of Representatives</b><small>43 elected seats · Lower chamber</small></div><span className="tag green">Configured</span></div><div className="chamber"><div className="chamber-icon">◈</div><div><b>Middle House</b><small>12 proposed members · Upper chamber</small></div><span className="tag amber">Proposed</span></div><p className="muted tiny">*Membership rules and powers remain configurable pending constitutional confirmation.</p></section>
        <section className="panel"><PanelTitle title="Latest proceedings" action="Open Hansard" onClick={()=>setTab("Hansard")}/>{events.slice(-3).reverse().map(e=><div className="mini-event" key={e.id}><span className="event-time">{e.time}</span><div><b>{e.speaker}</b><p>{e.text}</p></div></div>)}</section></div>
        <section className="panel"><PanelTitle title="Legislative business" action="All legislation" onClick={()=>setTab("Legislation")}/>{bills.map(b=><div className="bill-row" key={b.id}><div><b>{b.title}</b><small>{b.id} · {b.sponsor}</small></div><span className="tag">{b.stage}</span></div>)}</section>
      </>}
      {tab==="Live Parliament" && <><div className="live-head"><div><span className="eyebrow">CURRENT PROCEEDINGS</span><h2>{running?"Sitting in progress":"Chamber ready"}</h2><p className="muted">Automatic Speaker · Sequential debate · Persistent record when database is connected</p></div><button className={running?"secondary":"primary"} onClick={()=>running?setRunning(false):startSitting()}>{running?"Ⅱ Pause":"▶ Start sitting"}</button></div><div className="toolbar"><select value={chamber} onChange={e=>setChamber(e.target.value)}><option>House of Representatives</option><option>Middle House</option></select><span className="tag green">{running?"IN SESSION":"NOT IN SESSION"}</span></div><div className="transcript">{events.map(e=><article className="speech" key={e.id}><div className="speech-meta"><b>{e.speaker}</b><span>{e.time} · {e.role}</span></div><p>{e.text}</p></article>)}</div></>}
      {tab==="Members" && <section className="panel"><PanelTitle title="Members of Parliament"/><div className="empty"><b>Member roster required</b><p>Import the verified Greenwick 43-member House roster and the configured Middle House membership. The starter intentionally does not invent real MPs or their opinions.</p></div></section>}
      {tab==="Parties" && <section className="panel"><PanelTitle title="Political parties"/>{["Labor","Teal Conservative","Liberal","Foster Progressive","Green Party","Independent Union","Independents"].map((p,i)=><div className="bill-row" key={p}><div><b>{p}</b><small>Policy positions require verified party input</small></div><span className="tag">{i===6?"Non-party":"Party profile"}</span></div>)}</section>}
      {tab==="Legislation" && <section className="panel"><PanelTitle title="Legislation register"/><div className="form-row"><input value={newBill} onChange={e=>setNewBill(e.target.value)} placeholder="Enter a bill title"/><button className="primary" onClick={introduceBill}>Introduce demo bill</button></div>{bills.map(b=><div className="bill-row" key={b.id}><div><b>{b.title}</b><small>{b.id} · {b.sponsor}</small></div><span className="tag">{b.status}</span></div>)}</section>}
      {tab==="Question Time" && <section className="panel"><PanelTitle title="Question Time"/><p className="muted">Submit a demonstration question. A production build will route it to the minister responsible for the relevant portfolio and generate a grounded response.</p><textarea value={question} onChange={e=>setQuestion(e.target.value)} rows={4}/><button className="primary" onClick={askQuestion}>Submit question</button>{events.filter(e=>e.kind==="question"||e.kind==="answer").slice(-8).map(e=><article className="speech" key={e.id}><b>{e.speaker}</b><p>{e.text}</p></article>)}</section>}
      {tab==="Divisions" && <section className="panel"><PanelTitle title="Parliamentary divisions"/><p className="muted">Run an illustrative division to test the interface. Production divisions will require individual member decisions and constitutional quorum rules.</p><button className="primary" onClick={runDivision}>Run demo division</button>{votes&&<div className="vote-result"><h2>{votes.ayes} – {votes.noes}</h2><p>Ayes · Noes · {votes.abstentions} abstentions</p><div className="bar"><i style={{width:`${votes.ayes/(votes.ayes+votes.noes)*100}%`}}/></div><b>Illustrative result: motion carried</b></div>}</section>}
      {tab==="Hansard" && <section className="panel"><PanelTitle title="Hansard — sitting transcript"/><p className="muted">Demonstration transcript. Published Hansard will become immutable after finalisation, with corrections recorded separately.</p>{events.map(e=><article className="speech" key={e.id}><div className="speech-meta"><b>{e.speaker}</b><span>{e.time} · {e.role}</span></div><p>{e.text}</p></article>)}</section>}
      {tab==="Settings" && <section className="panel"><PanelTitle title="Simulation settings"/><div className="setting"><div><b>Automatic Speaker</b><small>AI presides over routine proceedings.</small></div><span className="tag green">Enabled</span></div><div className="setting"><div><b>Hybrid MP intelligence</b><small>Individual views influenced by party policy.</small></div><span className="tag green">Selected</span></div><div className="setting"><div><b>Bicameral Parliament</b><small>House and proposed Middle House.</small></div><span className="tag green">Enabled</span></div><div className="setting"><div><b>AI provider</b><small>Fallback demo generator active; production provider not configured.</small></div><span className="tag amber">Not connected</span></div></section>}
      <footer>PARLIAMENT OF GREENWICK <span>SIMULATED INSTITUTION · NOT AN OFFICIAL GOVERNMENT RECORD</span></footer>
    </section>
  </main>;
}
function Stat({label,value,detail}:{label:string;value:string;detail:string}) { return <div className="stat"><small>{label}</small><strong>{value}</strong><span>{detail}</span></div> }
function PanelTitle({title,action,onClick}:{title:string;action?:string;onClick?:()=>void}) { return <div className="panel-title"><h3>{title}</h3>{action&&<button onClick={onClick}>{action} →</button>}</div> }