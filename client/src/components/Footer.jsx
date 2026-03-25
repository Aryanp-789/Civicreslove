const Footer = () => {
  return (
    <footer
      style={{
        background: "#020617",
        padding: "60px 80px 30px",
        color: "#cbd5f5",
        marginTop: 80
      }}
    >
      {/* ================= TOP SECTION ================= */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr",
          gap: 40,
          paddingBottom: 40,
          borderBottom: "1px solid rgba(148,163,184,0.15)"
        }}
      >
        {/* LOGO + TAGLINE */}
        <div>
          <h2 style={{ marginBottom: 8 }}>CivicResolve</h2>
          <p style={{ fontSize: 13, opacity: 0.7 }}>
            Transparent civic issue management platform
          </p>
        </div>

        {/* COLUMN 1 */}
        <div>
          <h4 style={heading}>PLATFORM</h4>
          <p style={item}>Issue Reporting</p>
          <p style={item}>Track Requests</p>
          <p style={item}>Citizen Dashboard</p>
        </div>

        {/* COLUMN 2 */}
        <div>
          <h4 style={heading}>SERVICES</h4>
          <p style={item}>Officer Assignment</p>
          <p style={item}>Resolution Workflow</p>
          <p style={item}>Analytics</p>
        </div>

        {/* COLUMN 3 */}
        <div>
          <h4 style={heading}>SUPPORT</h4>
          <p style={item}>Help Center</p>
          <p style={item}>Guidelines</p>
          <p style={item}>Contact Support</p>
        </div>

        {/* COLUMN 4 */}
        <div>
          <h4 style={heading}>COMPANY</h4>
          <p style={item}>About</p>
          <p style={item}>Governance</p>
          <p style={item}>Resources</p>
        </div>
      </div>

      {/* ================= BOTTOM SECTION ================= */}
      <div
        style={{
          marginTop: 24,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14
        }}
      >
        {/* SOCIAL ICONS */}
        <div style={{ display: "flex", gap: 14 }}>
          {["C", "I", "V", "I", "L"].map((icon, index) => (
            <div
              key={index}
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                border: "1px solid rgba(148,163,184,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                cursor: "pointer",
                opacity: 0.8
              }}
            >
              {icon}
            </div>
          ))}
        </div>

        {/* COPYRIGHT */}
        <p style={{ fontSize: 12, opacity: 0.6 }}>
          © {new Date().getFullYear()} Public Eye. All rights reserved. Aryan Patil
        </p>
      </div>
    </footer>
  );
};

const heading = {
  fontSize: 13,
  marginBottom: 10,
  color: "#94a3b8"
};

const item = {
  fontSize: 13,
  marginBottom: 6,
  opacity: 0.75,
  cursor: "pointer"
};

export default Footer;
