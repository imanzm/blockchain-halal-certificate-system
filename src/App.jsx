import { useState, useEffect } from "react";
import {
  Shield, LayoutDashboard, FileCheck, Search, BarChart3,
  LogOut, Bell, ChevronDown, Plus, Edit2, Trash2, Download,
  QrCode, CheckCircle, XCircle, Clock, Hash, RefreshCw,
  TrendingUp, Award, Database, Eye, Filter, ChevronRight,
  Menu, X, Lock, User, AlertTriangle, Activity, Globe,
  FileText, Layers, Link, Cpu, Check
} from "lucide-react";

const COLORS = {
  darkGreen: "#1a4731",
  green: "#2d6a4f",
  lightGreen: "#40916c",
  paleGreen: "#d8f3dc",
  gold: "#c9a84c",
  goldLight: "#f4e4b4",
  goldDark: "#9a7a28",
  white: "#ffffff",
  offWhite: "#f8f9f6",
  gray50: "#f9fafb",
  gray100: "#f3f4f6",
  gray200: "#e5e7eb",
  gray300: "#d1d5db",
  gray400: "#9ca3af",
  gray600: "#4b5563",
  gray700: "#374151",
  gray900: "#111827",
  red: "#dc2626",
  redLight: "#fee2e2",
  amber: "#d97706",
  amberLight: "#fef3c7",
};

const sampleCertificates = [
  { id: "HC-2024-001", company: "Amanah Food Industries Sdn Bhd", product: "Chicken Processing", issueDate: "2024-01-15", expiryDate: "2025-01-14", status: "Active", hash: "3a7f2c...d8e1b4", qrGenerated: true, category: "Meat & Poultry" },
  { id: "HC-2024-002", company: "Barakah Bakery & Confectionery", product: "Bread & Pastries", issueDate: "2024-02-20", expiryDate: "2025-02-19", status: "Active", hash: "9b2e5f...a3c7d2", qrGenerated: true, category: "Bakery" },
  { id: "HC-2024-003", company: "Rezeki Seafood Processing", product: "Frozen Seafood", issueDate: "2023-06-10", expiryDate: "2024-06-09", status: "Expired", hash: "7d4a1c...e6f890", qrGenerated: true, category: "Seafood" },
  { id: "HC-2024-004", company: "Sinar Dairy Products Bhd", product: "Milk & Dairy", issueDate: "2024-03-05", expiryDate: "2025-03-04", status: "Active", hash: "1e8b3d...f4a2c9", qrGenerated: true, category: "Dairy" },
  { id: "HC-2024-005", company: "Maju Halal Catering Services", product: "Catering & Events", issueDate: "2024-04-18", expiryDate: "2025-04-17", status: "Pending", hash: "5c9f7a...b2d6e8", qrGenerated: false, category: "Food Service" },
  { id: "HC-2024-006", company: "Cahaya Cosmetics Manufacturing", product: "Halal Cosmetics", issueDate: "2024-05-01", expiryDate: "2025-04-30", status: "Active", hash: "8a6e4c...d1f3b7", qrGenerated: true, category: "Cosmetics" },
  { id: "HC-2024-007", company: "Berkah Spice & Seasoning Co", product: "Spices & Herbs", issueDate: "2023-11-20", expiryDate: "2024-11-19", status: "Expired", hash: "2f5d8b...c9e4a1", qrGenerated: true, category: "Condiments" },
  { id: "HC-2024-008", company: "Tulus Beverages Industries", product: "Halal Beverages", issueDate: "2024-06-12", expiryDate: "2025-06-11", status: "Active", hash: "6c3a9f...e7b2d5", qrGenerated: true, category: "Beverages" },
];

const recentActivities = [
  { time: "10:32 AM", action: "Certificate Issued", company: "Tulus Beverages Industries", cert: "HC-2024-008", user: "Admin Razif", type: "issue" },
  { time: "09:15 AM", action: "Verification Successful", company: "Sinar Dairy Products Bhd", cert: "HC-2024-004", user: "Inspector Halim", type: "verify" },
  { time: "08:50 AM", action: "Certificate Renewed", company: "Amanah Food Industries", cert: "HC-2024-001", user: "Admin Razif", type: "renew" },
  { time: "Yesterday", action: "Certificate Expired", company: "Berkah Spice & Seasoning", cert: "HC-2024-007", user: "System", type: "expire" },
  { time: "Yesterday", action: "Verification Failed", company: "Unknown Vendor", cert: "HC-XXXX", user: "Public Portal", type: "fail" },
];

const blockchainTxns = [
  { txHash: "0x3a7f2cd8e1b4f9a2...", block: "18,423,851", timestamp: "2024-01-15 09:23:11", certId: "HC-2024-001", action: "ISSUE", gas: "0.002341 ETH" },
  { txHash: "0x9b2e5fa3c7d21f8b...", block: "18,489,234", timestamp: "2024-02-20 14:10:45", certId: "HC-2024-002", action: "ISSUE", gas: "0.002156 ETH" },
  { txHash: "0x1e8b3df4a2c96d7e...", block: "18,521,099", timestamp: "2024-03-05 11:05:22", certId: "HC-2024-004", action: "ISSUE", gas: "0.002289 ETH" },
  { txHash: "0x8a6e4cd1f3b72e5a...", block: "18,578,412", timestamp: "2024-05-01 08:44:18", certId: "HC-2024-006", action: "ISSUE", gas: "0.002198 ETH" },
];

// ─── STYLES ───────────────────────────────────────────────────────────────────

const styles = {
  app: { fontFamily: "'Nunito Sans', 'Segoe UI', sans-serif", minHeight: "100vh", background: COLORS.offWhite, color: COLORS.gray900 },
  sidebar: { width: 248, background: COLORS.darkGreen, minHeight: "100vh", display: "flex", flexDirection: "column", position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 100, overflowY: "auto" },
  sidebarLogo: { padding: "24px 20px 20px", borderBottom: `1px solid rgba(255,255,255,0.1)` },
  logoMark: { width: 40, height: 40, background: COLORS.gold, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" },
  logoText: { color: COLORS.white, fontSize: 15, fontWeight: 700, letterSpacing: 0.3, marginTop: 2 },
  logoSub: { color: "rgba(255,255,255,0.5)", fontSize: 10, letterSpacing: 1, textTransform: "uppercase", marginTop: 1 },
  navSection: { padding: "16px 12px 8px" },
  navLabel: { color: "rgba(255,255,255,0.35)", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", padding: "0 8px", marginBottom: 4 },
  navItem: (active) => ({
    display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8,
    cursor: "pointer", marginBottom: 2, transition: "all 0.15s",
    background: active ? "rgba(201,168,76,0.18)" : "transparent",
    color: active ? COLORS.gold : "rgba(255,255,255,0.72)",
    borderLeft: active ? `2px solid ${COLORS.gold}` : "2px solid transparent",
    fontWeight: active ? 600 : 400, fontSize: 13.5,
  }),
  mainContent: { marginLeft: 248, display: "flex", flexDirection: "column", minHeight: "100vh" },
  topbar: { background: COLORS.white, borderBottom: `1px solid ${COLORS.gray200}`, padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 },
  pageContent: { padding: "28px 28px", flex: 1 },
  pageTitle: { fontSize: 22, fontWeight: 700, color: COLORS.gray900, marginBottom: 4 },
  pageSub: { fontSize: 13.5, color: COLORS.gray400, marginBottom: 24 },
  statCard: (color = COLORS.white) => ({
    background: color, borderRadius: 14, padding: "20px 22px",
    border: `1px solid ${COLORS.gray200}`, flex: 1, minWidth: 140,
    position: "relative", overflow: "hidden",
  }),
  statValue: { fontSize: 30, fontWeight: 800, color: COLORS.gray900, lineHeight: 1.1 },
  statLabel: { fontSize: 12, fontWeight: 600, color: COLORS.gray400, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 },
  statIcon: (bg, color) => ({
    width: 40, height: 40, borderRadius: 10, background: bg,
    display: "flex", alignItems: "center", justifyContent: "center", color, marginBottom: 12,
  }),
  card: { background: COLORS.white, borderRadius: 14, border: `1px solid ${COLORS.gray200}`, overflow: "hidden" },
  cardHeader: { padding: "16px 20px 14px", borderBottom: `1px solid ${COLORS.gray100}`, display: "flex", alignItems: "center", justifyContent: "space-between" },
  cardTitle: { fontSize: 14, fontWeight: 700, color: COLORS.gray700 },
  btn: (variant = "primary") => {
    const variants = {
      primary: { background: COLORS.darkGreen, color: COLORS.white, border: "none" },
      gold: { background: COLORS.gold, color: COLORS.darkGreen, border: "none" },
      outline: { background: "transparent", color: COLORS.gray700, border: `1px solid ${COLORS.gray300}` },
      danger: { background: COLORS.redLight, color: COLORS.red, border: `1px solid #fca5a5` },
    };
    return { ...variants[variant], padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, transition: "opacity 0.15s" };
  },
  input: { border: `1px solid ${COLORS.gray200}`, borderRadius: 8, padding: "9px 12px", fontSize: 13.5, outline: "none", background: COLORS.white, color: COLORS.gray900 },
  badge: (status) => {
    const map = {
      Active: { bg: "#dcfce7", color: "#15803d", dot: "#16a34a" },
      Expired: { bg: COLORS.redLight, color: COLORS.red, dot: COLORS.red },
      Pending: { bg: COLORS.amberLight, color: COLORS.amber, dot: COLORS.amber },
    };
    const s = map[status] || map.Active;
    return { display: "inline-flex", alignItems: "center", gap: 5, background: s.bg, color: s.color, padding: "3px 10px 3px 8px", borderRadius: 20, fontSize: 12, fontWeight: 600 };
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { padding: "11px 16px", textAlign: "left", fontSize: 11.5, fontWeight: 700, color: COLORS.gray400, textTransform: "uppercase", letterSpacing: 0.8, background: COLORS.gray50, borderBottom: `1px solid ${COLORS.gray200}` },
  td: { padding: "13px 16px", fontSize: 13.5, color: COLORS.gray700, borderBottom: `1px solid ${COLORS.gray100}` },
};

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function StatusDot({ status }) {
  const colors = { Active: "#16a34a", Expired: COLORS.red, Pending: COLORS.amber };
  return (
    <span style={{ ...styles.badge(status) }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: colors[status] || "#16a34a", display: "inline-block" }} />
      {status}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, iconBg, iconColor, trend }) {
  return (
    <div style={styles.statCard()}>
      <div style={styles.statIcon(iconBg, iconColor)}><Icon size={18} /></div>
      <div style={styles.statLabel}>{label}</div>
      <div style={styles.statValue}>{value}</div>
      {trend && <div style={{ fontSize: 11.5, color: COLORS.lightGreen, marginTop: 4, fontWeight: 600 }}>{trend}</div>}
    </div>
  );
}

// ─── PAGES ────────────────────────────────────────────────────────────────────

function LoginPage({ onLogin }) {
  const [user, setUser] = useState("admin@jakim.gov.my");
  const [pass, setPass] = useState("••••••••");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: COLORS.darkGreen, position: "relative", overflow: "hidden" }}>
      {/* Decorative BG */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: "absolute", borderRadius: "50%",
            border: `1px solid rgba(201,168,76,${0.06 + i * 0.02})`,
            width: 200 + i * 120, height: 200 + i * 120,
            top: "50%", left: "30%",
            transform: "translate(-50%, -50%)",
          }} />
        ))}
        <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, background: "rgba(201,168,76,0.06)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -80, left: -40, width: 240, height: 240, background: "rgba(255,255,255,0.03)", borderRadius: "50%" }} />
      </div>

      {/* Left Panel */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 80px", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 40 }}>
          <div style={{ width: 52, height: 52, background: COLORS.gold, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Shield size={28} color={COLORS.darkGreen} />
          </div>
          <div>
            <div style={{ color: COLORS.white, fontSize: 20, fontWeight: 800, letterSpacing: 0.2 }}>HalalChain</div>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>Certificate Authority</div>
          </div>
        </div>
        <h1 style={{ color: COLORS.white, fontSize: 40, fontWeight: 800, lineHeight: 1.2, marginBottom: 16, maxWidth: 480 }}>
          Blockchain-Based Halal Certificate Management
        </h1>
        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 16, lineHeight: 1.7, maxWidth: 420, marginBottom: 40 }}>
          Tamper-proof certification with blockchain verification. Trusted by regulatory bodies and manufacturers across Malaysia.
        </p>
        <div style={{ display: "flex", gap: 24 }}>
          {[["1,248", "Certificates"], ["99.8%", "Uptime"], ["48", "Organisations"]].map(([val, label]) => (
            <div key={label}>
              <div style={{ color: COLORS.gold, fontSize: 22, fontWeight: 800 }}>{val}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div style={{ width: 460, display: "flex", alignItems: "center", justifyContent: "center", padding: 40, position: "relative", zIndex: 2 }}>
        <div style={{ background: COLORS.white, borderRadius: 20, padding: 44, width: "100%", boxShadow: "0 24px 80px rgba(0,0,0,0.25)" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ width: 56, height: 56, background: COLORS.paleGreen, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <Lock size={24} color={COLORS.darkGreen} />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: COLORS.gray900, marginBottom: 6 }}>Administrator Login</h2>
            <p style={{ color: COLORS.gray400, fontSize: 13 }}>Secure access to HalalChain Portal</p>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: COLORS.gray600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>Email Address</label>
            <div style={{ position: "relative" }}>
              <User size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.gray400 }} />
              <input value={user} onChange={e => setUser(e.target.value)} style={{ ...styles.input, width: "100%", boxSizing: "border-box", paddingLeft: 36 }} />
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: COLORS.gray600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>Password</label>
            <div style={{ position: "relative" }}>
              <Lock size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.gray400 }} />
              <input type="password" value={pass} onChange={e => setPass(e.target.value)} style={{ ...styles.input, width: "100%", boxSizing: "border-box", paddingLeft: 36 }} />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: COLORS.gray600, cursor: "pointer" }}>
              <input type="checkbox" defaultChecked style={{ accentColor: COLORS.darkGreen }} /> Remember me
            </label>
            <span style={{ fontSize: 13, color: COLORS.lightGreen, cursor: "pointer", fontWeight: 600 }}>Forgot password?</span>
          </div>

          <button onClick={handleLogin} style={{ width: "100%", padding: "13px", background: loading ? COLORS.gray300 : COLORS.darkGreen, color: COLORS.white, border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            {loading ? <><RefreshCw size={16} style={{ animation: "spin 1s linear infinite" }} /> Authenticating...</> : <><Shield size={16} /> Sign In Securely</>}
          </button>

          <div style={{ marginTop: 20, padding: "12px 16px", background: COLORS.gray50, borderRadius: 8, border: `1px solid ${COLORS.gray200}` }}>
            <p style={{ fontSize: 11.5, color: COLORS.gray400, margin: 0, textAlign: "center" }}>
              🔒 Protected by blockchain authentication • JAKIM Certified Portal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardPage() {
  return (
    <div>
      <div style={styles.pageTitle}>Dashboard Overview</div>
      <div style={styles.pageSub}>Real-time monitoring of halal certification records • Last synced: Today, 10:45 AM</div>

      {/* Stats Row */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
        <StatCard icon={FileCheck} label="Total Certificates" value="1,248" iconBg={COLORS.paleGreen} iconColor={COLORS.darkGreen} trend="↑ 12 this month" />
        <StatCard icon={CheckCircle} label="Active Certificates" value="892" iconBg="#dcfce7" iconColor="#15803d" trend="↑ 8 renewed" />
        <StatCard icon={Clock} label="Expiring (30 days)" value="47" iconBg={COLORS.amberLight} iconColor={COLORS.amber} trend="⚠ Action needed" />
        <StatCard icon={XCircle} label="Expired" value="309" iconBg={COLORS.redLight} iconColor={COLORS.red} />
        <StatCard icon={Database} label="Blockchain Records" value="1,248" iconBg="#ede9fe" iconColor="#7c3aed" trend="100% verified" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20, marginBottom: 20 }}>
        {/* Recent Activity Table */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.cardTitle}>Recent Activity</div>
            <button style={styles.btn("outline")}>View All</button>
          </div>
          <table style={styles.table}>
            <thead>
              <tr>
                {["Time", "Action", "Company", "Certificate ID", "Officer", "Type"].map(h => <th key={h} style={styles.th}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {recentActivities.map((a, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? COLORS.white : COLORS.gray50 }}>
                  <td style={{ ...styles.td, color: COLORS.gray400, fontSize: 12 }}>{a.time}</td>
                  <td style={{ ...styles.td, fontWeight: 600 }}>{a.action}</td>
                  <td style={styles.td}>{a.company}</td>
                  <td style={{ ...styles.td, fontFamily: "monospace", color: COLORS.lightGreen, fontSize: 12 }}>{a.cert}</td>
                  <td style={{ ...styles.td, color: COLORS.gray400 }}>{a.user}</td>
                  <td style={styles.td}>
                    <span style={{
                      padding: "2px 9px", borderRadius: 12, fontSize: 11, fontWeight: 700,
                      background: a.type === "verify" ? "#dcfce7" : a.type === "fail" ? COLORS.redLight : a.type === "expire" ? COLORS.amberLight : COLORS.paleGreen,
                      color: a.type === "verify" ? "#15803d" : a.type === "fail" ? COLORS.red : a.type === "expire" ? COLORS.amber : COLORS.darkGreen,
                    }}>{a.type.toUpperCase()}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Blockchain Status */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.cardTitle}>Blockchain Network</div>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#16a34a", display: "inline-block", boxShadow: "0 0 6px #16a34a" }} />
          </div>
          <div style={{ padding: "16px 20px" }}>
            {[
              { label: "Network", value: "Ethereum Mainnet", icon: Globe },
              { label: "Latest Block", value: "#18,621,447", icon: Layers },
              { label: "Gas Price", value: "23 Gwei", icon: Activity },
              { label: "Confirmations", value: "12 blocks", icon: Check },
              { label: "Total Txns", value: "1,248 records", icon: Database },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${COLORS.gray100}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.gray600, fontSize: 13 }}>
                  <Icon size={14} color={COLORS.gray400} /> {label}
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.darkGreen }}>{value}</span>
              </div>
            ))}
            <div style={{ marginTop: 16, padding: "12px", background: COLORS.paleGreen, borderRadius: 10, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: COLORS.darkGreen, fontWeight: 700 }}>✓ All Records Verified</div>
              <div style={{ fontSize: 11, color: COLORS.lightGreen, marginTop: 2 }}>Immutable blockchain integrity confirmed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={styles.cardTitle}>Certificate Distribution by Category</div>
        </div>
        <div style={{ padding: "20px", display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { cat: "Meat & Poultry", count: 342, pct: 27 },
            { cat: "Bakery & Confectionery", count: 198, pct: 16 },
            { cat: "Dairy Products", count: 156, pct: 12 },
            { cat: "Seafood", count: 134, pct: 11 },
            { cat: "Beverages", count: 121, pct: 10 },
            { cat: "Food Service", count: 98, pct: 8 },
            { cat: "Cosmetics", count: 87, pct: 7 },
            { cat: "Others", count: 112, pct: 9 },
          ].map(({ cat, count, pct }) => (
            <div key={cat} style={{ flex: "1 1 180px", padding: "14px 16px", background: COLORS.gray50, borderRadius: 10, border: `1px solid ${COLORS.gray200}` }}>
              <div style={{ fontSize: 12, color: COLORS.gray400, marginBottom: 6 }}>{cat}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.gray900 }}>{count}</div>
              <div style={{ marginTop: 8, background: COLORS.gray200, borderRadius: 4, height: 4, overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", background: COLORS.gold, borderRadius: 4 }} />
              </div>
              <div style={{ fontSize: 11, color: COLORS.gray400, marginTop: 4 }}>{pct}% of total</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CertificatePage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);

  const filtered = sampleCertificates.filter(c =>
    (filterStatus === "All" || c.status === filterStatus) &&
    (c.company.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <div style={styles.pageTitle}>Certificate Management</div>
          <div style={styles.pageSub}>Issue, manage and track all halal certification records</div>
        </div>
        <button onClick={() => setShowModal(true)} style={styles.btn("gold")}>
          <Plus size={15} /> Issue New Certificate
        </button>
      </div>

      {/* Filters */}
      <div style={{ ...styles.card, marginBottom: 20 }}>
        <div style={{ padding: "14px 20px", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: "1 1 260px" }}>
            <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.gray400 }} />
            <input placeholder="Search company or certificate ID..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ ...styles.input, paddingLeft: 34, width: "100%", boxSizing: "border-box" }} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["All", "Active", "Pending", "Expired"].map(s => (
              <button key={s} onClick={() => setFilterStatus(s)} style={{
                padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer",
                background: filterStatus === s ? COLORS.darkGreen : COLORS.gray100,
                color: filterStatus === s ? COLORS.white : COLORS.gray600,
                border: "none", transition: "all 0.15s",
              }}>{s}</button>
            ))}
          </div>
          <button style={styles.btn("outline")}><Filter size={13} /> Filters</button>
          <button style={styles.btn("outline")}><Download size={13} /> Export</button>
        </div>
      </div>

      {/* Table */}
      <div style={styles.card}>
        <div style={{ padding: "12px 20px 10px", borderBottom: `1px solid ${COLORS.gray100}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, color: COLORS.gray400 }}>{filtered.length} certificates found</span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={styles.table}>
            <thead>
              <tr>
                {["Cert. ID", "Company Name", "Category", "Issue Date", "Expiry Date", "Status", "QR Code", "Actions"].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((cert, i) => (
                <tr key={cert.id} style={{ background: i % 2 === 0 ? COLORS.white : COLORS.gray50, transition: "background 0.1s" }}>
                  <td style={{ ...styles.td, fontFamily: "monospace", fontWeight: 700, color: COLORS.darkGreen, fontSize: 12 }}>{cert.id}</td>
                  <td style={{ ...styles.td, fontWeight: 600 }}>{cert.company}</td>
                  <td style={{ ...styles.td, color: COLORS.gray400, fontSize: 13 }}>{cert.category}</td>
                  <td style={{ ...styles.td, fontSize: 13 }}>{cert.issueDate}</td>
                  <td style={{ ...styles.td, fontSize: 13, color: cert.status === "Expired" ? COLORS.red : COLORS.gray700 }}>{cert.expiryDate}</td>
                  <td style={styles.td}><StatusDot status={cert.status} /></td>
                  <td style={styles.td}>
                    {cert.qrGenerated
                      ? <div style={{ display: "flex", alignItems: "center", gap: 5, color: COLORS.lightGreen, fontSize: 12, fontWeight: 600 }}><QrCode size={14} /> Generated</div>
                      : <div style={{ display: "flex", alignItems: "center", gap: 5, color: COLORS.amber, fontSize: 12, fontWeight: 600 }}><AlertTriangle size={14} /> Pending</div>}
                  </td>
                  <td style={styles.td}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => setSelected(cert)} style={{ padding: "5px 8px", borderRadius: 6, border: `1px solid ${COLORS.gray200}`, background: COLORS.white, cursor: "pointer", color: COLORS.gray600 }}><Eye size={13} /></button>
                      <button style={{ padding: "5px 8px", borderRadius: 6, border: `1px solid ${COLORS.gray200}`, background: COLORS.white, cursor: "pointer", color: COLORS.amber }}><Edit2 size={13} /></button>
                      <button style={{ padding: "5px 8px", borderRadius: 6, border: `1px solid #fca5a5`, background: COLORS.redLight, cursor: "pointer", color: COLORS.red }}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: COLORS.white, borderRadius: 18, padding: 32, width: 520, maxHeight: "85vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: COLORS.gray900 }}>Certificate Details</h2>
              <button onClick={() => setSelected(null)} style={{ background: COLORS.gray100, border: "none", borderRadius: 8, padding: "6px 8px", cursor: "pointer" }}><X size={16} /></button>
            </div>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <div style={{ width: 120, height: 120, background: COLORS.gray100, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
                <QrCode size={48} color={COLORS.darkGreen} />
                <span style={{ fontSize: 10, color: COLORS.gray400 }}>QR Code</span>
              </div>
            </div>
            {[
              ["Certificate ID", selected.id],
              ["Company Name", selected.company],
              ["Product / Service", selected.product],
              ["Category", selected.category],
              ["Issue Date", selected.issueDate],
              ["Expiry Date", selected.expiryDate],
              ["Status", null],
              ["Blockchain Hash", selected.hash],
            ].map(([label, val]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${COLORS.gray100}`, fontSize: 13 }}>
                <span style={{ color: COLORS.gray400, fontWeight: 600 }}>{label}</span>
                {label === "Status" ? <StatusDot status={selected.status} /> : <span style={{ fontWeight: label === "Certificate ID" || label === "Blockchain Hash" ? 700 : 500, color: label === "Blockchain Hash" ? COLORS.darkGreen : COLORS.gray900, fontFamily: label === "Blockchain Hash" ? "monospace" : "inherit", fontSize: label === "Blockchain Hash" ? 12 : 13 }}>{val}</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* New Cert Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: COLORS.white, borderRadius: 18, padding: 36, width: 500 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800 }}>Issue New Certificate</h2>
              <button onClick={() => setShowModal(false)} style={{ background: COLORS.gray100, border: "none", borderRadius: 8, padding: "6px 8px", cursor: "pointer" }}><X size={16} /></button>
            </div>
            {[["Company Name", "text", "e.g. ABC Food Industries Sdn Bhd"], ["Product / Service", "text", "e.g. Chicken Processing"], ["Category", "text", "e.g. Meat & Poultry"], ["Issue Date", "date", ""], ["Expiry Date", "date", ""]].map(([label, type, ph]) => (
              <div key={label} style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: COLORS.gray600, marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</label>
                <input type={type} placeholder={ph} style={{ ...styles.input, width: "100%", boxSizing: "border-box" }} />
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button style={{ flex: 1, ...styles.btn("outline"), justifyContent: "center" }} onClick={() => setShowModal(false)}>Cancel</button>
              <button style={{ flex: 1, ...styles.btn("primary"), justifyContent: "center" }} onClick={() => setShowModal(false)}><Shield size={14} /> Issue & Register on Chain</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function VerificationPage() {
  const [scanId, setScanId] = useState("HC-2024-001");
  const [result, setResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  const handleVerify = () => {
    setScanning(true);
    setResult(null);
    setTimeout(() => {
      const cert = sampleCertificates.find(c => c.id === scanId.trim().toUpperCase());
      setResult(cert ? { ...cert, valid: cert.status === "Active" } : { valid: false, notFound: true });
      setScanning(false);
    }, 1800);
  };

  return (
    <div>
      <div style={styles.pageTitle}>Certificate Verification</div>
      <div style={styles.pageSub}>Instant blockchain-powered halal certificate verification for consumers and regulators</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Scanner Panel */}
        <div style={styles.card}>
          <div style={styles.cardHeader}><div style={styles.cardTitle}>QR Code / Manual Verification</div></div>
          <div style={{ padding: 24 }}>
            {/* QR Placeholder */}
            <div style={{ background: COLORS.gray50, border: `2px dashed ${COLORS.gray300}`, borderRadius: 14, padding: 40, textAlign: "center", marginBottom: 20 }}>
              <QrCode size={56} color={COLORS.gray300} style={{ margin: "0 auto 12px", display: "block" }} />
              <p style={{ fontSize: 14, color: COLORS.gray400, margin: 0, fontWeight: 600 }}>Point camera at QR Code</p>
              <p style={{ fontSize: 12, color: COLORS.gray300, margin: "4px 0 0" }}>or enter certificate ID below</p>
            </div>

            <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
              <input value={scanId} onChange={e => setScanId(e.target.value)} placeholder="Enter Certificate ID (e.g. HC-2024-001)" style={{ ...styles.input, flex: 1 }} />
              <button onClick={handleVerify} style={{ ...styles.btn("primary"), whiteSpace: "nowrap" }}>
                {scanning ? <><RefreshCw size={14} /> Verifying...</> : <><Search size={14} /> Verify</>}
              </button>
            </div>
            <p style={{ fontSize: 11.5, color: COLORS.gray400, margin: 0 }}>Try: HC-2024-001, HC-2024-003, or HC-2024-005</p>

            <div style={{ marginTop: 20, padding: 14, background: COLORS.paleGreen, borderRadius: 10, display: "flex", gap: 10, alignItems: "flex-start" }}>
              <Shield size={16} color={COLORS.darkGreen} style={{ flexShrink: 0, marginTop: 1 }} />
              <p style={{ fontSize: 12, color: COLORS.darkGreen, margin: 0, lineHeight: 1.6 }}>
                All verification checks are performed against immutable blockchain records. Results are cryptographically guaranteed and cannot be tampered with.
              </p>
            </div>
          </div>
        </div>

        {/* Result Panel */}
        <div style={styles.card}>
          <div style={styles.cardHeader}><div style={styles.cardTitle}>Verification Result</div></div>
          <div style={{ padding: 24 }}>
            {scanning && (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <RefreshCw size={36} color={COLORS.gold} style={{ animation: "spin 1s linear infinite", margin: "0 auto 16px", display: "block" }} />
                <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.gray700 }}>Querying Blockchain...</div>
                <div style={{ fontSize: 13, color: COLORS.gray400, marginTop: 6 }}>Computing SHA-256 hash and verifying records</div>
              </div>
            )}

            {!scanning && !result && (
              <div style={{ textAlign: "center", padding: "40px 0", color: COLORS.gray400 }}>
                <FileCheck size={40} color={COLORS.gray300} style={{ margin: "0 auto 14px", display: "block" }} />
                <div style={{ fontSize: 14, fontWeight: 600 }}>Awaiting Verification</div>
                <div style={{ fontSize: 12, marginTop: 6 }}>Enter a certificate ID or scan a QR code</div>
              </div>
            )}

            {result && (
              <div>
                {/* Badge */}
                <div style={{
                  padding: "16px 20px", borderRadius: 12, marginBottom: 20,
                  background: result.valid ? "#dcfce7" : COLORS.redLight,
                  border: `1px solid ${result.valid ? "#86efac" : "#fca5a5"}`,
                  display: "flex", alignItems: "center", gap: 12,
                }}>
                  {result.valid
                    ? <CheckCircle size={28} color="#15803d" />
                    : <XCircle size={28} color={COLORS.red} />}
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: result.valid ? "#15803d" : COLORS.red }}>
                      {result.valid ? "✓ CERTIFICATE VALID" : "✗ CERTIFICATE INVALID"}
                    </div>
                    <div style={{ fontSize: 12, color: result.valid ? "#16a34a" : "#ef4444", marginTop: 2 }}>
                      {result.valid ? "Blockchain verified — authentic halal certificate" : result.notFound ? "Certificate not found in registry" : "Certificate has expired or been revoked"}
                    </div>
                  </div>
                </div>

                {result.id && (
                  <>
                    {[
                      ["Certificate ID", result.id],
                      ["Certified Company", result.company],
                      ["Product / Service", result.product],
                      ["Issue Date", result.issueDate],
                      ["Valid Until", result.expiryDate],
                      ["Status", null],
                    ].map(([label, val]) => (
                      <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: `1px solid ${COLORS.gray100}`, fontSize: 13 }}>
                        <span style={{ color: COLORS.gray400, fontWeight: 600 }}>{label}</span>
                        {label === "Status" ? <StatusDot status={result.status} /> : <span style={{ fontWeight: 600, color: COLORS.gray900 }}>{val}</span>}
                      </div>
                    ))}

                    {/* Hash */}
                    <div style={{ marginTop: 16, padding: "14px 16px", background: COLORS.gray50, borderRadius: 10, border: `1px solid ${COLORS.gray200}` }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                        <Hash size={13} color={COLORS.gray400} />
                        <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.gray400, textTransform: "uppercase", letterSpacing: 0.8 }}>SHA-256 Blockchain Hash</span>
                      </div>
                      <div style={{ fontFamily: "monospace", fontSize: 12, color: COLORS.darkGreen, wordBreak: "break-all", fontWeight: 700 }}>
                        0x{result.hash}f8c2a19b3e7d1045c6fa28...
                      </div>
                      <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                        <span style={{ fontSize: 11, color: COLORS.lightGreen, fontWeight: 600 }}>✓ Hash verified on-chain</span>
                        <span style={{ fontSize: 11, color: COLORS.gray400 }}>• Block #18,423,851</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Verifications */}
      <div style={{ ...styles.card, marginTop: 20 }}>
        <div style={styles.cardHeader}><div style={styles.cardTitle}>Recent Public Verifications</div></div>
        <table style={styles.table}>
          <thead>
            <tr>
              {["Timestamp", "Certificate ID", "Company", "Verified By", "IP Region", "Result"].map(h => <th key={h} style={styles.th}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {[
              ["Today 10:42", "HC-2024-001", "Amanah Food Industries", "Public Portal", "Kuala Lumpur", true],
              ["Today 09:18", "HC-2024-004", "Sinar Dairy Products", "Mobile App", "Petaling Jaya", true],
              ["Today 08:55", "HC-XXXX", "Unknown", "Public Portal", "Johor Bahru", false],
              ["Yesterday 17:30", "HC-2024-002", "Barakah Bakery", "API Integration", "Penang", true],
            ].map(([time, id, company, by, region, valid], i) => (
              <tr key={i}>
                <td style={{ ...styles.td, fontSize: 12, color: COLORS.gray400 }}>{time}</td>
                <td style={{ ...styles.td, fontFamily: "monospace", color: COLORS.darkGreen, fontSize: 12 }}>{id}</td>
                <td style={{ ...styles.td, fontSize: 13 }}>{company}</td>
                <td style={{ ...styles.td, fontSize: 12, color: COLORS.gray400 }}>{by}</td>
                <td style={{ ...styles.td, fontSize: 12, color: COLORS.gray400 }}>{region}</td>
                <td style={styles.td}>
                  <span style={{ ...styles.badge(valid ? "Active" : "Expired"), fontSize: 11 }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: valid ? "#16a34a" : COLORS.red, display: "inline-block" }} />
                    {valid ? "Valid" : "Invalid"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReportsPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <div style={styles.pageTitle}>Reports & Analytics</div>
          <div style={styles.pageSub}>Certificate issuance, verification statistics and blockchain transaction summaries</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={styles.btn("outline")}><Filter size={13} /> Date Range</button>
          <button style={styles.btn("gold")}><Download size={13} /> Download Report</button>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: "flex", gap: 14, marginBottom: 22, flexWrap: "wrap" }}>
        {[
          { label: "Total Issued (YTD)", value: "318", icon: FileCheck, bg: COLORS.paleGreen, ic: COLORS.darkGreen },
          { label: "Verifications (YTD)", value: "4,721", icon: Search, bg: "#ede9fe", ic: "#7c3aed" },
          { label: "Success Rate", value: "97.3%", icon: TrendingUp, bg: "#dcfce7", ic: "#15803d" },
          { label: "Blockchain Txns", value: "1,248", icon: Link, bg: COLORS.amberLight, ic: COLORS.amber },
          { label: "Avg. Verification Time", value: "1.2s", icon: Cpu, bg: "#e0f2fe", ic: "#0369a1" },
        ].map(({ label, value, icon: Icon, bg, ic }) => (
          <StatCard key={label} icon={Icon} label={label} value={value} iconBg={bg} iconColor={ic} />
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Monthly Issuance */}
        <div style={styles.card}>
          <div style={styles.cardHeader}><div style={styles.cardTitle}>Monthly Certificate Issuance (2024)</div></div>
          <div style={{ padding: "20px 20px 8px" }}>
            {[
              ["Jan", 28], ["Feb", 34], ["Mar", 22], ["Apr", 41], ["May", 38],
              ["Jun", 29], ["Jul", 45], ["Aug", 31], ["Sep", 37], ["Oct", 0], ["Nov", 0], ["Dec", 0],
            ].map(([month, val]) => (
              <div key={month} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ width: 30, fontSize: 11, color: COLORS.gray400, fontWeight: 600 }}>{month}</span>
                <div style={{ flex: 1, background: COLORS.gray100, borderRadius: 4, height: 20, overflow: "hidden" }}>
                  <div style={{ width: val ? `${(val / 45) * 100}%` : "0%", height: "100%", background: val > 0 ? COLORS.darkGreen : "transparent", borderRadius: 4, display: "flex", alignItems: "center", paddingLeft: val > 0 ? 8 : 0 }}>
                    {val > 0 && <span style={{ fontSize: 10, color: COLORS.white, fontWeight: 700 }}>{val}</span>}
                  </div>
                </div>
                <span style={{ width: 30, fontSize: 11, color: COLORS.gray400, textAlign: "right" }}>{val || "–"}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Trend */}
        <div style={styles.card}>
          <div style={styles.cardHeader}><div style={styles.cardTitle}>Weekly Verification Volume</div></div>
          <div style={{ padding: 20 }}>
            <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 140, marginBottom: 12 }}>
              {[82, 145, 93, 178, 210, 156, 289, 201, 175, 234, 198, 267, 156, 312].map((h, i) => (
                <div key={i} style={{ flex: 1, background: i === 13 ? COLORS.gold : COLORS.darkGreen, borderRadius: "3px 3px 0 0", opacity: i === 13 ? 1 : 0.6 + (i / 14) * 0.4, height: `${(h / 312) * 100}%`, minWidth: 12, transition: "opacity 0.2s", position: "relative" }} title={`${h} verifications`} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: COLORS.gray400 }}>
              <span>14 weeks ago</span><span>This week</span>
            </div>
            <div style={{ marginTop: 14, display: "flex", gap: 16 }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.darkGreen }}>312</div>
                <div style={{ fontSize: 11, color: COLORS.gray400 }}>This week</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.gold }}>+17%</div>
                <div style={{ fontSize: 11, color: COLORS.gray400 }}>vs last week</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.gray700 }}>4,721</div>
                <div style={{ fontSize: 11, color: COLORS.gray400 }}>YTD total</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blockchain Transactions */}
      <div style={{ ...styles.card, marginBottom: 20 }}>
        <div style={styles.cardHeader}>
          <div style={styles.cardTitle}>Blockchain Transaction Ledger</div>
          <button style={styles.btn("outline")}><RefreshCw size={13} /> Sync</button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={styles.table}>
            <thead>
              <tr>{["Tx Hash", "Block No.", "Timestamp", "Certificate ID", "Action", "Gas Fee"].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {blockchainTxns.map((tx, i) => (
                <tr key={i}>
                  <td style={{ ...styles.td, fontFamily: "monospace", fontSize: 11, color: "#7c3aed" }}>{tx.txHash}</td>
                  <td style={{ ...styles.td, fontFamily: "monospace", fontSize: 12 }}>{tx.block}</td>
                  <td style={{ ...styles.td, fontSize: 12, color: COLORS.gray400 }}>{tx.timestamp}</td>
                  <td style={{ ...styles.td, fontFamily: "monospace", fontSize: 12, color: COLORS.darkGreen, fontWeight: 700 }}>{tx.certId}</td>
                  <td style={styles.td}>
                    <span style={{ padding: "3px 10px", borderRadius: 12, fontSize: 11, fontWeight: 700, background: COLORS.paleGreen, color: COLORS.darkGreen }}>
                      {tx.action}
                    </span>
                  </td>
                  <td style={{ ...styles.td, fontFamily: "monospace", fontSize: 12, color: COLORS.gray400 }}>{tx.gas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Certificate Status Breakdown */}
      <div style={styles.card}>
        <div style={styles.cardHeader}><div style={styles.cardTitle}>Certificate Status Distribution</div></div>
        <div style={{ padding: 20, display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            {[
              { status: "Active", count: 892, pct: 71, color: "#16a34a", bg: "#dcfce7" },
              { status: "Expired", count: 309, pct: 25, color: COLORS.red, bg: COLORS.redLight },
              { status: "Pending", count: 47, pct: 4, color: COLORS.amber, bg: COLORS.amberLight },
            ].map(({ status, count, pct, color, bg }) => (
              <div key={status} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.gray700 }}>{status}</span>
                  <span style={{ fontSize: 13, fontWeight: 800, color }}>{count} <span style={{ fontSize: 11, fontWeight: 500, color: COLORS.gray400 }}>({pct}%)</span></span>
                </div>
                <div style={{ background: COLORS.gray100, borderRadius: 6, height: 10, overflow: "hidden" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 6 }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ width: 160, textAlign: "center", padding: 20, background: COLORS.gray50, borderRadius: 14, border: `1px solid ${COLORS.gray200}` }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: COLORS.gray900 }}>1,248</div>
            <div style={{ fontSize: 12, color: COLORS.gray400, fontWeight: 600, marginTop: 4 }}>Total Certificates</div>
            <div style={{ marginTop: 12, fontSize: 12, color: COLORS.lightGreen, fontWeight: 700 }}>100% Blockchain Recorded</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LAYOUT ───────────────────────────────────────────────────────────────────

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "certificates", label: "Certificates", icon: FileCheck },
  { id: "verification", label: "Verification", icon: Shield },
  { id: "reports", label: "Reports", icon: BarChart3 },
];

export default function App() {
  const [page, setPage] = useState("login");
  const [activePage, setActivePage] = useState("dashboard");

  if (page === "login") {
    return (
      <>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800;900&display=swap'); * { margin: 0; padding: 0; box-sizing: border-box; } @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        <LoginPage onLogin={() => setPage("app")} />
      </>
    );
  }

  const pageComponents = {
    dashboard: <DashboardPage />,
    certificates: <CertificatePage />,
    verification: <VerificationPage />,
    reports: <ReportsPage />,
  };

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800;900&display=swap'); * { margin: 0; padding: 0; box-sizing: border-box; } @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } body { background: ${COLORS.offWhite}; }`}</style>
      <div style={styles.app}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <div style={styles.sidebarLogo}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={styles.logoMark}><Shield size={22} color={COLORS.darkGreen} /></div>
              <div>
                <div style={styles.logoText}>HalalChain</div>
                <div style={styles.logoSub}>Certificate Authority</div>
              </div>
            </div>
          </div>

          <div style={styles.navSection}>
            <div style={styles.navLabel}>Main Menu</div>
            {navItems.map(({ id, label, icon: Icon }) => (
              <div key={id} style={styles.navItem(activePage === id)} onClick={() => setActivePage(id)}>
                <Icon size={16} />
                {label}
              </div>
            ))}
          </div>

          <div style={styles.navSection}>
            <div style={styles.navLabel}>System</div>
            {[{ label: "Audit Logs", icon: FileText }, { label: "Settings", icon: Globe }].map(({ label, icon: Icon }) => (
              <div key={label} style={styles.navItem(false)}>
                <Icon size={16} /> {label}
              </div>
            ))}
          </div>

          <div style={{ marginTop: "auto", padding: "20px 12px 24px" }}>
            <div style={{ padding: "12px 14px", background: "rgba(255,255,255,0.06)", borderRadius: 10, marginBottom: 10, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 34, height: 34, background: COLORS.gold, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: COLORS.darkGreen }}>AR</div>
              <div>
                <div style={{ color: COLORS.white, fontSize: 13, fontWeight: 700 }}>Admin Razif</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>Super Administrator</div>
              </div>
            </div>
            <div style={{ ...styles.navItem(false), justifyContent: "center" }} onClick={() => setPage("login")}>
              <LogOut size={15} /> Sign Out
            </div>
          </div>
        </div>

        {/* Main */}
        <div style={styles.mainContent}>
          <div style={styles.topbar}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ fontSize: 13, color: COLORS.gray400 }}>
                HalalChain Portal <ChevronRight size={12} style={{ verticalAlign: "middle", margin: "0 2px" }} />
                <span style={{ color: COLORS.gray700, fontWeight: 600 }}>{navItems.find(n => n.id === activePage)?.label}</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ padding: "6px 12px", background: COLORS.paleGreen, borderRadius: 20, display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: COLORS.darkGreen }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#16a34a" }} />
                Blockchain: Live
              </div>
              <button style={{ position: "relative", background: COLORS.gray100, border: "none", borderRadius: 8, padding: "8px", cursor: "pointer" }}>
                <Bell size={15} color={COLORS.gray600} />
                <span style={{ position: "absolute", top: 4, right: 4, width: 7, height: 7, background: COLORS.red, borderRadius: "50%", border: `2px solid ${COLORS.white}` }} />
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <div style={{ width: 32, height: 32, background: COLORS.darkGreen, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: COLORS.white }}>AR</div>
                <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.gray700 }}>Admin Razif</span>
                <ChevronDown size={14} color={COLORS.gray400} />
              </div>
            </div>
          </div>

          <div style={styles.pageContent}>
            {pageComponents[activePage]}
          </div>
        </div>
      </div>
    </>
  );
}
