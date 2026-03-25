import { useNavigate } from "react-router-dom";
import "../App.css";
import Footer from "../components/Footer";
import LandingNavbar from "../components/LandingNavbar";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <LandingNavbar />

      {/* ================= HERO ================= */}
      <div
        className="container fade-up"
        style={{
          minHeight: "100vh",
          paddingTop: 120,
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 60,
          alignItems: "center"
        }}
      >
        <div>
          

          <h1 style={{ fontSize: 56, lineHeight: 1.1, marginTop: 20 }}>
            Transparent & Efficient
            <br />
            Civic Issue Resolution
          </h1>

          <p style={{ marginTop: 20, opacity: 0.75, maxWidth: 560 }}>
            CivicResolve enables citizens to report issues, track progress,
            and ensures accountability between citizens, officers,
            and administrators.
          </p>

          <div style={{ display: "flex", gap: 16, marginTop: 36 }}>
            <button onClick={() => navigate("/register")}>
              Get Started
            </button>
            <button
              className="secondary"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </div>

        <div className="card" style={{ padding: 40 }}>
          <h3>Who is it for?</h3>
          <p style={{ opacity: 0.7 }}>Citizens • Officers • Admin</p>
          <ul style={{ marginTop: 20, opacity: 0.75 }}>
            <li>✔ Role-based dashboards</li>
            <li>✔ Real-time issue tracking</li>
            <li>✔ Email notifications</li>
            <li>✔ Secure authentication</li>
          </ul>
        </div>
      </div>

      {/* ================= TESTIMONIALS ================= */}
      <div className="container fade-up">
        <h2 style={{ textAlign: "center" }}>Trusted by Communities</h2>
        <p style={{ textAlign: "center", opacity: 0.7 }}>
          What stakeholders say about CivicResolve
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 30,
            marginTop: 40
          }}
        >
          <div className="card">
            <p style={{ opacity: 0.8 }}>
              “CivicResolve reduced issue resolution time significantly
              and improved transparency.”
            </p>
            <p style={{ marginTop: 12, fontSize: 13, opacity: 0.6 }}>
              – Municipal Administrator
            </p>
          </div>

          <div className="card">
            <p style={{ opacity: 0.8 }}>
              “The platform makes it easy for citizens to raise issues
              and track updates.”
            </p>
            <p style={{ marginTop: 12, fontSize: 13, opacity: 0.6 }}>
              – City Resident
            </p>
          </div>

          <div className="card">
            <p style={{ opacity: 0.8 }}>
              “Clear dashboards and assignment flow improved officer productivity.”
            </p>
            <p style={{ marginTop: 12, fontSize: 13, opacity: 0.6 }}>
              – Field Officer
            </p>
          </div>
        </div>
      </div>

      {/* ================= CTA ================= */}
      <div
        className="container fade-up"
        style={{ textAlign: "center", marginTop: 80 }}
      >
        <div className="card">
          <h2>Ready to improve civic issue management?</h2>
          <p style={{ opacity: 0.7, marginTop: 10 }}>
            Join CivicResolve and experience transparent governance.
          </p>

          <div style={{ marginTop: 24 }}>
            <button onClick={() => navigate("/register")}>
              Get Started Now
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
