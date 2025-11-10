import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const navStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    background: "#1e1e2f",
    padding: "15px 0",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const linkStyle = (path) => ({
    color: location.pathname === path ? "#00d8ff" : "#fff",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "18px",
    transition: "color 0.3s ease, transform 0.2s ease",
  });

  const linkHover = {
    transform: "scale(1.1)",
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle("/")}>Home</Link>
      <Link to="/about" style={linkStyle("/about")}>About</Link>
      <Link to="/contact" style={linkStyle("/contact")}>Contact</Link>
      <Link to="/login" style={linkStyle("/login")}>Login</Link>
    </nav>
  );
}

export default Navbar;
