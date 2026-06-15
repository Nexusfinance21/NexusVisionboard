import { useState } from "react";

const C = {
  bg: "#080B12",
  card: "#0D1117",
  border: "#1C2333",
  borderLight: "#2D3748",
  ink: "#F0F4FF",
  mid: "#8892A4",
  light: "#4A5568",
  accent: "#4F8EF7",
  accentGlow: "rgba(79,142,247,0.15)",
  green: "#10B981",
  greenGlow: "rgba(16,185,129,0.12)",
  gold: "#F59E0B",
  goldGlow: "rgba(245,158,11,0.12)",
  purple: "#8B5CF6",
  purpleGlow: "rgba(139,92,246,0.12)",
  red: "#EF4444",
};

const SECTIONS = ["Story", "Vision", "Product", "Token", "Market", "Roadmap", "Investors", "Approach"];

const phases = [
  {
    phase: "Phase 1",
    period: "2025 — Now",
    title: "Foundation",
    color: C.accent,
    status: "active",
    items: [
      "Launch Nexus web platform (nexusapp.app)",
      "Build personal brand — document the €300 journey",
      "Affiliate revenue: Trading 212, eToro, DEGIRO",
      "Grow waitlist to 1,000 users",
      "Register ENI, open Revolut Business",
      "Reach €1K/month revenue",
    ],
  },
  {
    phase: "Phase 2",
    period: "2025 Q3–Q4",
    title: "Product",
    color: C.purple,
    status: "upcoming",
    items: [
      "Launch Nexus App (iOS + Android)",
      "MBway + PIX + PALOP payment corridors",
      "Investment dashboard with portfolio basket",
      "Nexus Pro subscription (€9–14/mo)",
      "BTC, USDC, USDT integration",
      "Seed round: €150K–€300K target",
    ],
  },
  {
    phase: "Phase 3",
    period: "2026",
    title: "Token & Scale",
    color: C.gold,
    status: "planned",
    items: [
      "NXT Token launch — backed by real-world impact",
      "Education fund for Africa (PALOP markets)",
      "Expand: Angola, Mozambique, Cape Verde, Guinea-Bissau",
      "Series A: €2M–€5M",
      "Real estate investment layer",
      "100K+ active users",
    ],
  },
  {
    phase: "Phase 4",
    period: "2027–2028",
    title: "Nexus Bank",
    color: C.green,
    status: "vision",
    items: [
      "Apply for EMI licence (European)",
      "Nexus Investment Bank — accessible to everyone",
      "Full exchange: crypto ↔ fiat ↔ stocks",
      "African banking corridors — underbanked populations",
      "IPO or strategic acquisition path",
      "The PayPal of the Lusophone world",
    ],
  },
];

const productLayers = [
  {
    icon: "⟷",
    title: "Send & Receive",
    sub: "The PayPal Layer",
    color: C.accent,
    desc: "Instant transfers between MBway, PIX, and PALOP corridors. No friction, no IBAN needed. Just a phone number.",
    tags: ["MBway", "PIX", "PALOP", "Instant"],
  },
  {
    icon: "◈",
    title: "Invest",
    sub: "The Dashboard Layer",
    color: C.purple,
    desc: "Switch to your investment view. See your portfolio basket, performance %, and diversification — beautifully simple.",
    tags: ["BTC", "USDC", "Stocks", "Real Estate"],
  },
  {
    icon: "◎",
    title: "NXT Token",
    sub: "The Impact Layer",
    color: C.gold,
    desc: "Every NXT token is anchored to real-world value. A portion of each transaction funds verified education projects in Africa.",
    tags: ["NXT", "Education", "Africa", "Impact"],
  },
  {
    icon: "▣",
    title: "Nexus Bank",
    sub: "The End Game",
    color: C.green,
    desc: "An investment bank that works for people who've never had access to one. Europe + Lusophone Africa. Regulated. Transparent.",
    tags: ["EMI Licence", "Exchange", "Loans", "Wealth"],
  },
];

const markets = [
  { name: "Portugal", pop: "10M", banked: "95%", angle: "Home base. Fintech-forward. Strong crypto adoption.", color: C.accent },
  { name: "Brazil", pop: "215M", banked: "84%", angle: "PIX already dominant. Massive appetite for investment tools.", color: C.purple },
  { name: "Angola", pop: "35M", banked: "29%", angle: "Underbanked. Portuguese-speaking. Massive opportunity.", color: C.gold },
  { name: "Mozambique", pop: "33M", banked: "21%", angle: "Mobile money dominant. First mover advantage.", color: C.green },
  { name: "Cape Verde", pop: "500K", banked: "67%", angle: "Diaspora remittances. EU-adjacent. Easy regulatory entry.", color: C.red },
];

const investorPoints = [
  {
    label: "The Problem",
    icon: "◐",
    color: C.red,
    content: "500M+ Lusophone people are split across incompatible financial systems. Sending money from Lisbon to Luanda costs 8–12% in fees. There is no unified financial layer for this corridor.",
  },
  {
    label: "The Solution",
    icon: "◑",
    color: C.accent,
    content: "Nexus is the financial operating system for the Lusophone world — starting with Portugal and PALOP. One app. Send, invest, save, grow. In Portuguese. Built for this corridor.",
  },
  {
    label: "The Traction",
    icon: "◒",
    color: C.green,
    content: "Founded by Isaac Grispos, 25, from Portugal. Built from €300. Waitlist growing. Affiliate revenue live. Personal brand documenting the journey with thousands following.",
  },
  {
    label: "The Ask",
    icon: "◓",
    color: C.gold,
    content: "Seed round: €150K–€300K for 8–12% equity. Used for: app development (€80K), regulatory/legal (€40K), marketing & growth (€50K), ops (€30K).",
  },
];

const approachPrinciples = [
  {
    title: "Don't sell. Show.",
    color: C.accent,
    desc: "Your content is the pitch. Every post documenting the €300 journey IS your marketing. Investors and users come to you — not the other way around.",
    action: "Post the journey daily. The platform follows.",
  },
  {
    title: "Design is the difference.",
    color: C.purple,
    desc: "Revolut won because it felt different. Nexus needs to feel like nothing else in the Lusophone market — bold, clean, premium but accessible.",
    action: "Every screen should feel like it was made by someone who cares.",
  },
  {
    title: "The corridor is the moat.",
    color: C.gold,
    desc: "No one owns PT–PALOP financially. You get there first, you own the corridor. Network effects make it almost impossible to displace you later.",
    action: "Move fast on Angola and Cape Verde specifically.",
  },
  {
    title: "Impact is strategy.",
    color: C.green,
    desc: "The NXT education anchor isn't charity — it's differentiation, press coverage, regulatory goodwill, and community loyalty all in one.",
    action: "Partner with one verified African school before token launch.",
  },
  {
    title: "Build in public.",
    color: C.red,
    desc: "Your age, your €300 start, your Portuguese background — these are assets, not liabilities. Be the most transparent fintech founder in Europe.",
    action: "Monthly public revenue updates. Investors love founders who do this.",
  },
];

function Tag({ label, color }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, letterSpacing: 0.8,
      color, background: color + "18", border: `1px solid ${color}30`,
      padding: "2px 8px", borderRadius: 4,
    }}>{label}</span>
  );
}

function SectionHeader({ title, sub, color = C.accent }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color, textTransform: "uppercase", marginBottom: 8 }}>
        {sub}
      </div>
      <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900, color: C.ink, letterSpacing: -0.5 }}>{title}</h2>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("Story");

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: C.ink }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; } 
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 2px; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(8,11,18,0.92)", backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${C.border}`,
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: `linear-gradient(135deg, ${C.accent}, ${C.purple})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 900, color: "#fff",
            }}>N</div>
            <div>
              <span style={{ fontSize: 15, fontWeight: 800, color: C.ink }}>Nexus</span>
              <span style={{ fontSize: 11, color: C.light, marginLeft: 8, fontFamily: "'DM Mono'" }}>Master Vision · Isaac Grispos, 25</span>
            </div>
          </div>
          <div style={{ fontSize: 11, color: C.light, fontFamily: "'DM Mono'" }}>CONFIDENTIAL</div>
        </div>

        {/* Nav */}
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px", display: "flex", gap: 2, overflowX: "auto", paddingBottom: 1 }}>
          {SECTIONS.map(s => (
            <button key={s} onClick={() => setActive(s)} style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "10px 14px", fontSize: 12, fontWeight: active === s ? 700 : 500,
              color: active === s ? C.accent : C.mid,
              borderBottom: active === s ? `2px solid ${C.accent}` : "2px solid transparent",
              fontFamily: "inherit", whiteSpace: "nowrap", transition: "all 0.15s",
            }}>{s}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px 80px", animation: "fadeUp 0.4s ease" }}>

        {/* STORY */}
        {active === "Story" && (
          <div>
            <SectionHeader sub="The Origin" title="Where This Begins" color={C.accent} />
            <div style={{
              background: `linear-gradient(135deg, ${C.accentGlow}, transparent)`,
              border: `1px solid ${C.border}`, borderRadius: 20, padding: "36px 40px", marginBottom: 24,
            }}>
              <div style={{ fontSize: 13, color: C.accent, fontWeight: 700, marginBottom: 16, fontFamily: "'DM Mono'" }}>FOUNDER · ISAAC GRISPOS · AGE 25 · PORTUGAL</div>
              <p style={{ fontSize: 18, lineHeight: 1.8, color: C.ink, margin: "0 0 20px", fontWeight: 400 }}>
                It started with <strong style={{ color: C.accent }}>€300</strong>. Not a pitch deck. Not a co-founder. Not a startup accelerator.
                Just a 25-year-old in Portugal who put his first €300 into the market and realised something was broken.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: C.mid, margin: "0 0 20px" }}>
                Sending money to family in Angola? 10% in fees. Investing from Portugal into something simple? Five apps, three banks, zero clarity.
                Connecting the Lusophone world financially? <em>Nobody had built it.</em>
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: C.mid, margin: 0 }}>
                So Isaac started building Nexus — not to become a unicorn, but because the tool he needed didn't exist.
                That's still the reason it's being built today.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Started with", value: "€300", color: C.accent },
                { label: "Age", value: "25", color: C.purple },
                { label: "Target market", value: "500M+", color: C.gold },
              ].map(s => (
                <div key={s.label} style={{
                  background: C.card, border: `1px solid ${C.border}`,
                  borderRadius: 16, padding: "24px", textAlign: "center",
                }}>
                  <div style={{ fontSize: 32, fontWeight: 900, color: s.color, letterSpacing: -1 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: C.mid, marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "24px 28px" }}>
              <div style={{ fontSize: 12, color: C.mid, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>The Narrative Arc</div>
              {[
                { step: "01", text: "€300 invested. Realise the tools are broken for people like me.", done: true },
                { step: "02", text: "Build Nexus as a public project. Document everything.", done: true },
                { step: "03", text: "Affiliate revenue → Pro subscriptions → App launch.", done: false },
                { step: "04", text: "PT–PALOP payment corridor. The PayPal of the Lusophone world.", done: false },
                { step: "05", text: "NXT Token. Real impact. Education in Africa anchors real value.", done: false },
                { step: "06", text: "Nexus Bank. An investment bank that works for everyone.", done: false },
              ].map(item => (
                <div key={item.step} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{
                    fontFamily: "'DM Mono'", fontSize: 11, color: item.done ? C.accent : C.light,
                    fontWeight: 700, flexShrink: 0, marginTop: 2,
                  }}>{item.step}</div>
                  <div style={{
                    fontSize: 14, color: item.done ? C.ink : C.mid, lineHeight: 1.6,
                    textDecoration: item.done ? "none" : "none",
                  }}>{item.text}</div>
                  {item.done && <div style={{ marginLeft: "auto", color: C.green, fontSize: 12, flexShrink: 0 }}>✓ live</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VISION */}
        {active === "Vision" && (
          <div>
            <SectionHeader sub="The North Star" title="What Nexus Is Building" color={C.purple} />
            <div style={{
              background: "#0D1117", border: `1px solid ${C.border}`,
              borderRadius: 20, padding: "36px 40px", marginBottom: 24,
              backgroundImage: `radial-gradient(ellipse at top right, ${C.purpleGlow}, transparent 60%)`,
            }}>
              <p style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.6, color: C.ink, margin: 0 }}>
                Nexus is the <span style={{ color: C.purple }}>financial operating system</span> for the Lusophone world —
                connecting 500 million people across Portugal, Brazil, and Africa through one unified layer
                for sending, investing, and building wealth.
              </p>
            </div>

            <div style={{ display: "grid", gap: 16, marginBottom: 24 }}>
              {[
                { title: "Short term (1–2 years)", color: C.accent, items: ["#1 fintech brand in Portugal for young investors", "Active in Angola, Cape Verde, Mozambique", "50,000 app users", "€100K MRR"] },
                { title: "Medium term (3–4 years)", color: C.purple, items: ["NXT Token live and traded", "Real estate investment layer", "250K users across Lusophone corridor", "Series A closed"] },
                { title: "Long term (5+ years)", color: C.gold, items: ["Nexus Bank — EMI licensed", "The PayPal + Robinhood of Lusophone Africa/Europe", "1M+ users", "IPO or strategic partnership"] },
              ].map(v => (
                <div key={v.title} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "24px 28px" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: v.color, marginBottom: 12 }}>{v.title}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    {v.items.map(i => (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ color: v.color, fontSize: 10 }}>▶</span>
                        <span style={{ fontSize: 13, color: C.mid }}>{i}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              background: "#080B12", border: `1px solid ${C.gold}30`,
              borderRadius: 16, padding: "24px 28px",
              backgroundImage: `radial-gradient(ellipse at bottom left, ${C.goldGlow}, transparent 60%)`,
            }}>
              <div style={{ fontSize: 12, color: C.gold, fontWeight: 700, marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>The One-Line Vision</div>
              <p style={{ fontSize: 18, color: C.ink, margin: 0, fontStyle: "italic", lineHeight: 1.6 }}>
                "What Revolut did for Europe, Nexus does for the Lusophone world — with purpose built in from day one."
              </p>
            </div>
          </div>
        )}

        {/* PRODUCT */}
        {active === "Product" && (
          <div>
            <SectionHeader sub="The App" title="What You're Building" color={C.green} />
            <div style={{ display: "grid", gap: 16, marginBottom: 24 }}>
              {productLayers.map(p => (
                <div key={p.title} style={{
                  background: C.card, border: `1px solid ${C.border}`,
                  borderRadius: 16, padding: "24px 28px", display: "flex", gap: 24, alignItems: "flex-start",
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                    background: p.color + "18", border: `1px solid ${p.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22, color: p.color,
                  }}>{p.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                      <span style={{ fontSize: 16, fontWeight: 800, color: C.ink }}>{p.title}</span>
                      <span style={{ fontSize: 11, color: p.color, fontWeight: 600 }}>{p.sub}</span>
                    </div>
                    <p style={{ fontSize: 14, color: C.mid, margin: "0 0 12px", lineHeight: 1.6 }}>{p.desc}</p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {p.tags.map(t => <Tag key={t} label={t} color={p.color} />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "24px 28px" }}>
              <div style={{ fontSize: 12, color: C.mid, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>Design Philosophy</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { title: "Two modes", desc: "Payment mode (simple, fast, friendly) and Investment mode (clean dashboard, data-rich). One swipe between worlds." },
                  { title: "Feels like a game", desc: "Streaks, portfolio milestones, NXT earned. Gamification without being childish — think Duolingo meets Revolut." },
                  { title: "Portuguese first", desc: "Not translated. Written in PT from scratch. Cultural references, local payment methods, local support." },
                  { title: "Zero learning curve", desc: "Someone who's never invested before can set up a portfolio in under 3 minutes. That's the bar." },
                ].map(d => (
                  <div key={d.title} style={{ padding: "16px", background: "#080B12", borderRadius: 12, border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginBottom: 6 }}>{d.title}</div>
                    <div style={{ fontSize: 12, color: C.mid, lineHeight: 1.6 }}>{d.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOKEN */}
        {active === "Token" && (
          <div>
            <SectionHeader sub="NXT Token" title="Crypto With Purpose" color={C.gold} />
            <div style={{
              background: C.card,
              backgroundImage: `radial-gradient(ellipse at top, ${C.goldGlow}, transparent 60%)`,
              border: `1px solid ${C.gold}30`, borderRadius: 20, padding: "36px 40px", marginBottom: 24,
            }}>
              <div style={{ fontSize: 13, color: C.gold, fontWeight: 700, marginBottom: 16, fontFamily: "'DM Mono'" }}>NEXUS TOKEN · NXT</div>
              <p style={{ fontSize: 16, color: C.mid, lineHeight: 1.8, margin: "0 0 20px" }}>
                NXT isn't another meme coin. Every token is anchored to a real-world output:
                verified education infrastructure in Africa. This creates genuine utility, press coverage,
                regulatory goodwill, and — critically — community loyalty that pure crypto projects can't buy.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { label: "Value anchor", value: "Education projects (verified on-chain)" },
                  { label: "Utility", value: "Pay fees, earn rewards, governance votes" },
                  { label: "Revenue split", value: "X% of every transaction → education fund" },
                  { label: "Target markets", value: "Angola, Mozambique, Guinea-Bissau, S. Tomé" },
                ].map(t => (
                  <div key={t.label} style={{ background: "#080B12", borderRadius: 12, padding: "16px", border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 11, color: C.gold, fontWeight: 700, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.8 }}>{t.label}</div>
                    <div style={{ fontSize: 13, color: C.ink }}>{t.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "24px 28px" }}>
              <div style={{ fontSize: 12, color: C.mid, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>Why This Works</div>
              {[
                { point: "Press magnet", desc: "Crypto + Africa education = every tech/impact journalist wants to cover it." },
                { point: "Regulatory edge", desc: "Impact-anchored tokens face far less scrutiny than purely speculative ones." },
                { point: "Community loyalty", desc: "Users feel good spending NXT. That's retention you can't buy with discounts." },
                { point: "Real differentiation", desc: "No other Lusophone fintech has this. You own the narrative." },
              ].map(w => (
                <div key={w.point} style={{ display: "flex", gap: 16, marginBottom: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, flexShrink: 0, minWidth: 130 }}>{w.point}</div>
                  <div style={{ fontSize: 13, color: C.mid, lineHeight: 1.6 }}>{w.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MARKET */}
        {active === "Market" && (
          <div>
            <SectionHeader sub="The Opportunity" title="Why This Corridor. Why Now." color={C.accent} />
            <div style={{ display: "grid", gap: 12, marginBottom: 24 }}>
              {markets.map(m => (
                <div key={m.name} style={{
                  background: C.card, border: `1px solid ${C.border}`,
                  borderRadius: 14, padding: "20px 24px",
                  display: "flex", alignItems: "center", gap: 20,
                }}>
                  <div style={{ minWidth: 120 }}>
                    <div style={{ fontSize: 16, fontWeight: 800, color: C.ink }}>{m.name}</div>
                    <div style={{ fontSize: 12, color: C.mid, marginTop: 2 }}>Pop: {m.pop}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: C.mid, lineHeight: 1.5 }}>{m.angle}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 20, fontWeight: 900, color: m.color }}>{m.banked}</div>
                    <div style={{ fontSize: 10, color: C.light }}>banked</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "Remittance fees PT→AO", value: "8–12%", note: "We charge 0.5–1%", color: C.red },
                { label: "Lusophone internet users", value: "300M+", note: "Growing 18% YoY", color: C.accent },
                { label: "African fintech market", value: "$65B", note: "By 2030 (McKinsey)", color: C.gold },
                { label: "Underbanked in PALOP", value: "70%+", note: "Mobile-first opportunity", color: C.green },
              ].map(s => (
                <div key={s.label} style={{
                  background: C.card, border: `1px solid ${C.border}`,
                  borderRadius: 14, padding: "20px 24px",
                }}>
                  <div style={{ fontSize: 11, color: C.mid, marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: s.color, letterSpacing: -1 }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: C.light, marginTop: 4 }}>{s.note}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ROADMAP */}
        {active === "Roadmap" && (
          <div>
            <SectionHeader sub="The Game Plan" title="Phase by Phase" color={C.purple} />
            <div style={{ display: "grid", gap: 16 }}>
              {phases.map((p, idx) => (
                <div key={p.phase} style={{
                  background: C.card, border: `1px solid ${p.status === "active" ? p.color + "50" : C.border}`,
                  borderRadius: 16, padding: "24px 28px",
                  boxShadow: p.status === "active" ? `0 0 30px ${p.color}15` : "none",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: p.color, fontFamily: "'DM Mono'" }}>{p.phase}</span>
                        {p.status === "active" && (
                          <span style={{
                            fontSize: 9, fontWeight: 800, color: p.color,
                            background: p.color + "18", border: `1px solid ${p.color}30`,
                            padding: "2px 8px", borderRadius: 4, letterSpacing: 1,
                            animation: "pulse 2s infinite",
                          }}>ACTIVE</span>
                        )}
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>{p.title}</div>
                      <div style={{ fontSize: 12, color: C.mid, marginTop: 2 }}>{p.period}</div>
                    </div>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: p.color + "18", border: `1px solid ${p.color}30`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 16, color: p.color, fontWeight: 900,
                    }}>{idx + 1}</div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    {p.items.map(item => (
                      <div key={item} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <span style={{ color: p.color, fontSize: 10, marginTop: 3, flexShrink: 0 }}>▶</span>
                        <span style={{ fontSize: 13, color: C.mid, lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INVESTORS */}
        {active === "Investors" && (
          <div>
            <SectionHeader sub="The Pitch" title="For Investors" color={C.gold} />
            <div style={{ display: "grid", gap: 16, marginBottom: 24 }}>
              {investorPoints.map(p => (
                <div key={p.label} style={{
                  background: C.card, border: `1px solid ${C.border}`,
                  borderRadius: 16, padding: "24px 28px", display: "flex", gap: 20,
                }}>
                  <div style={{
                    fontSize: 24, color: p.color, flexShrink: 0,
                    width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center",
                    background: p.color + "12", borderRadius: 10, border: `1px solid ${p.color}25`,
                  }}>{p.icon}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: p.color, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8 }}>{p.label}</div>
                    <p style={{ fontSize: 14, color: C.mid, margin: 0, lineHeight: 1.7 }}>{p.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              background: "#080B12", border: `1px solid ${C.gold}30`,
              borderRadius: 16, padding: "28px 32px",
              backgroundImage: `radial-gradient(ellipse at top right, ${C.goldGlow}, transparent)`,
            }}>
              <div style={{ fontSize: 12, color: C.gold, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>How to Approach Investors</div>
              {[
                { step: "1", text: "Don't cold email. Get warm intros through LinkedIn, AngelList, or fintech communities in PT." },
                { step: "2", text: "Lead with traction, not the idea. 'I have X waitlist users and €Y MRR' opens doors. Ideas don't." },
                { step: "3", text: "Target impact investors and African tech funds — they understand the corridor and love the NXT angle." },
                { step: "4", text: "Build in public first. Investors DM founders they follow. Your content IS your investor funnel." },
                { step: "5", text: "Portugal: Faber, Shilling, Indico Capital. Globally: angels in the diaspora community (Angola, Brazil)." },
              ].map(s => (
                <div key={s.step} style={{ display: "flex", gap: 16, marginBottom: 14, alignItems: "flex-start" }}>
                  <div style={{
                    fontFamily: "'DM Mono'", fontSize: 11, color: C.gold, fontWeight: 700,
                    background: C.gold + "18", border: `1px solid ${C.gold}30`,
                    width: 24, height: 24, borderRadius: 6, display: "flex",
                    alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>{s.step}</div>
                  <div style={{ fontSize: 13, color: C.mid, lineHeight: 1.6 }}>{s.text}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* APPROACH */}
        {active === "Approach" && (
          <div>
            <SectionHeader sub="Brand & Design" title="How to Show Up" color={C.green} />
            <div style={{ display: "grid", gap: 16, marginBottom: 24 }}>
              {approachPrinciples.map(p => (
                <div key={p.title} style={{
                  background: C.card, border: `1px solid ${C.border}`,
                  borderRadius: 16, padding: "24px 28px",
                  borderLeft: `3px solid ${p.color}`,
                }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, marginBottom: 8 }}>{p.title}</div>
                  <p style={{ fontSize: 14, color: C.mid, margin: "0 0 14px", lineHeight: 1.7 }}>{p.desc}</p>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: p.color }}>→</span>
                    <span style={{ fontSize: 12, color: p.color, fontWeight: 600 }}>{p.action}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "24px 28px" }}>
              <div style={{ fontSize: 12, color: C.mid, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>Design Direction for the App</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "Tone", value: "Premium but warm. Not cold like a bank. Not loud like crypto Twitter." },
                  { label: "Colours", value: "Deep navy + electric blue + warm gold. African sunset meets fintech." },
                  { label: "Typography", value: "Bold, confident. Large numbers. Clear hierarchy. Data feels beautiful." },
                  { label: "Interaction", value: "Fluid animations. Every tap feels satisfying. Micro-feedback everywhere." },
                  { label: "Voice", value: "Smart friend who happens to know finance. Never corporate. Never jargon." },
                  { label: "Reference points", value: "Revolut (clarity) + Duolingo (delight) + Cash App (simplicity)" },
                ].map(d => (
                  <div key={d.label} style={{ background: "#080B12", borderRadius: 10, padding: "14px 16px", border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 10, color: C.green, fontWeight: 700, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.8 }}>{d.label}</div>
                    <div style={{ fontSize: 12, color: C.mid, lineHeight: 1.5 }}>{d.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
