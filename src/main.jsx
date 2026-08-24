import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Home, Search, Gem, Gavel, ShoppingCart, Package, LockKeyhole,
  Star, ClipboardList, MessageSquare, UserRound, LogOut, Bell,
  ChevronLeft, ChevronRight, MoreVertical, ExternalLink, Percent,
  Truck, Diamond, ArrowUpRight, SlidersHorizontal, Plus, Menu,
  X, Sparkles, Eye, Clock3
} from "lucide-react";
import "./styles.css";

const categories = [
  ["Round", "1,761", "round"],
  ["Pear", "695", "pear"],
  ["Oval", "849", "oval"],
  ["Marquise", "292", "marquise"],
  ["Emerald", "384", "emerald"],
  ["Cushion", "342", "cushion"],
  ["Princess", "220", "princess"],
  ["Radiant", "176", "radiant"]
];

const stones = [
  { id:"GF-279044", shape:"Emerald", carat:"2.51", color:"B", grade:"GIA", price:"$13,239.45", type:"Natural Diamond", tone:"ice" },
  { id:"GF-183920", shape:"Round", carat:"1.08", color:"G", grade:"VS1", price:"$5,420.00", type:"Natural Diamond", tone:"blue" },
  { id:"GF-510284", shape:"Oval", carat:"2.02", color:"F", grade:"VS2", price:"$9,850.00", type:"Natural Diamond", tone:"navy" },
];

const navItems = [
  ["Dashboard", Home],
  ["Search Inventory", Search],
  ["Diamonds", Diamond],
  ["Gemstones", Gem],
  ["My Bids", Gavel],
  ["My Basket", ShoppingCart],
  ["My Orders", Package],
  ["My Holds", LockKeyhole],
  ["Favorites", Star],
  ["Saved Searches", ClipboardList],
  ["Messages", MessageSquare],
  ["Account", UserRound],
];

function App() {
  const [active, setActive] = useState("Dashboard");
  const [sidebar, setSidebar] = useState(false);
  const [hero, setHero] = useState(0);

  const nextHero = () => setHero((hero + 1) % stones.length);
  const prevHero = () => setHero((hero - 1 + stones.length) % stones.length);
  const currentStone = stones[hero];

  return (
    <div className="app">
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setSidebar(true)} aria-label="Open menu"><Menu size={22}/></button>
        <div className="brand">
          <div className="brand-mark"><span>G</span></div>
          <div className="brand-title">GEM<span>FLOW</span></div>
        </div>
        <div className="top-title">DASHBOARD</div>
        <div className="top-actions">
          <button className="icon-btn"><Bell size={19}/><span className="notification-dot"/></button>
          <div className="user-chip">
            <div className="avatar">YA</div>
            <div className="user-info"><strong>Yogya Arora</strong><small>Administrator</small></div>
          </div>
          <button className="logout"><LogOut size={17}/> Logout</button>
        </div>
      </header>

      <aside className={`sidebar ${sidebar ? "open" : ""}`}>
        <button className="close-sidebar" onClick={() => setSidebar(false)}><X size={22}/></button>
        <nav>
          {navItems.map(([label, Icon]) => (
            <button
              key={label}
              className={`nav-item ${active === label ? "active" : ""}`}
              onClick={() => { setActive(label); setSidebar(false); }}
            >
              <Icon size={20}/>
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <Sparkles size={18}/>
            <div><strong>Need help?</strong><span>Ask your CRM</span></div>
          </div>
        </div>
      </aside>
      {sidebar && <div className="overlay" onClick={() => setSidebar(false)}/>}

      <main className="main">
        <section className="stats-grid">
          <Stat title="NEW STONES" value="3" icon={<Diamond/>} />
          <Stat title="MY BASKET" value="4" icon={<ShoppingCart/>} extra={<><b>5.04</b> CRT <em>$9,215.81</em></>} />
          <Stat title="MY BIDS" value="0" icon={<Gavel/>} />
          <Stat title="MY PRICE REQUESTS" value="0" icon={<Percent/>} extra={<span className="muted">Next MDPM: Aug 28 2026 12:00 PM</span>} />
          <Stat title="MY ORDERS" value="10" icon={<Truck/>} extra={<><b>10</b> PENDING&nbsp;&nbsp; <b>0</b> TRANSIT&nbsp;&nbsp; <b>0</b> READY</>} />
          <Stat title="MY HOLDS" value="0" icon={<LockKeyhole/>} />
        </section>

        <section className="category-strip">
          {categories.map(([name, count, shape]) => (
            <button className="category" key={name}>
              <span className={`shape ${shape}`}></span>
              <span>{name}</span><strong>/{count}</strong>
            </button>
          ))}
          <button className="strip-more"><ChevronRight size={18}/></button>
        </section>

        <section className="content-grid">
          <div className="hero-card">
            <div className="hero-image">
              <div className={`diamond-art ${currentStone.tone}`}>
                <div className="diamond-core"></div>
              </div>
              <button className="carousel left" onClick={prevHero}><ChevronLeft/></button>
              <button className="carousel right" onClick={nextHero}><ChevronRight/></button>
              <div className="hero-badge">FEATURED INVENTORY</div>
            </div>
            <div className="hero-meta">
              <div>
                <a className="stock-id">{currentStone.id}</a>
                <strong>{currentStone.shape}</strong>
                <span>{currentStone.carat} CT</span>
                <span>{currentStone.color}</span>
                <span>{currentStone.grade}</span>
              </div>
              <b>{currentStone.price}</b>
            </div>
          </div>

          <div className="promo-card">
            <div className="promo-image navy">
              <div className="promo-wordmark">GEM<span>FLOW</span></div>
              <div className="promo-diamond"></div>
              <small>Natural • Lab • Color</small>
            </div>
          </div>

          <div className="quick-stack">
            <Quick title="SEARCH INVENTORY" icon={<Search/>} onClick={() => setActive("Search Inventory")} />
            <Quick title="YOUR DISCOUNT ELIGIBILITY" value="-1.5%" icon={<Percent/>} />
            <Quick title="NEW ARRIVALS" value="24" icon={<Sparkles/>} />
          </div>
        </section>

        <section className="lower-grid">
          <div className="panel ask-panel">
            <div className="panel-title"><h3>Ask Your CRM</h3><button><MoreVertical size={18}/></button></div>
            <div className="crm-row">
              <div className="mini-gem"><Gem size={18}/></div>
              <div><strong>Find me a 2ct oval sapphire</strong><span>Natural • Blue • Sri Lanka</span></div>
              <button className="small-action"><ArrowUpRight size={15}/></button>
            </div>
            <div className="crm-row">
              <div className="mini-gem"><Diamond size={18}/></div>
              <div><strong>Best price for G VS1 round</strong><span>1.00–1.20 ct • Natural</span></div>
              <button className="small-action"><ArrowUpRight size={15}/></button>
            </div>
          </div>

          <div className="panel">
            <PanelHeader title="MY VIEWED" action="View all"/>
            <div className="table-head"><span>STONE</span><span>CARAT</span><span>COLOR</span><span>CLARITY</span><span>PRICE</span></div>
            {[
              ["379889","0.90 ct","G","IF","$1,652"],
              ["482117","1.21 ct","F","VS1","$3,980"],
              ["902144","2.03 ct","H","VS2","$7,340"]
            ].map((r,i)=><div className="table-row" key={i}><div><span className="round-dot"></span><b>{r[0]}</b></div><span>{r[1]}</span><span>{r[2]}</span><span>{r[3]}</span><strong>{r[4]}</strong></div>)}
          </div>

          <div className="panel">
            <PanelHeader title="MY SAVED SEARCHES" action="Manage"/>
            <div className="saved-card"><div><b>Round Natural G VS1</b><span>12,480 matches • Updated 2h ago</span></div><Eye size={17}/></div>
            <div className="saved-card"><div><b>Sri Lankan Blue Sapphire</b><span>86 matches • Updated yesterday</span></div><Eye size={17}/></div>
          </div>

          <div className="panel">
            <PanelHeader title="MY APPOINTMENT" action="Calendar"/>
            <div className="appointment"><div className="date-box"><strong>28</strong><span>AUG</span></div><div><b>Diamond buying review</b><span>12:00 PM • Online</span></div><button><ExternalLink size={16}/></button></div>
            <div className="appointment"><div className="date-box"><strong>02</strong><span>SEP</span></div><div><b>Supplier meeting</b><span>04:30 PM • Showroom</span></div><button><ExternalLink size={16}/></button></div>
          </div>
        </section>

        <section className="inventory-preview">
          <div className="section-heading"><div><small>MARKETPLACE</small><h2>New & Recommended</h2></div><button className="outline-btn"><SlidersHorizontal size={16}/> Filters</button></div>
          <div className="stone-grid">
            {stones.map((stone) => <StoneCard stone={stone} key={stone.id}/>)}
            <div className="add-card"><Plus size={30}/><b>Browse all inventory</b><span>Open advanced search</span></div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({title,value,icon,extra}) {
  return <div className="stat-card"><div className="stat-copy"><small>{title}</small><strong>{value}</strong>{extra && <div className="stat-extra">{extra}</div>}</div><div className="stat-icon">{icon}</div></div>
}
function Quick({title,value,icon,onClick}) {
  return <button className="quick-card" onClick={onClick}><div><small>{title}</small>{value && <strong>{value}</strong>}</div><span className="quick-icon">{icon}</span></button>
}
function PanelHeader({title,action}) { return <div className="panel-title"><h3>{title}</h3><button>{action}</button></div> }
function StoneCard({stone}) {
  return <div className="stone-card"><div className={`stone-photo ${stone.tone}`}><div className="diamond-art small"><div className="diamond-core"></div></div><button className="heart"><Star size={16}/></button></div><div className="stone-info"><div><a>{stone.id}</a><b>{stone.shape} {stone.carat} CT</b><span>{stone.color} • {stone.grade}</span></div><strong>{stone.price}</strong></div></div>
}

createRoot(document.getElementById("root")).render(<App />);
