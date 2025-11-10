import { Link } from "react-router-dom";

export default function Navbar() {
  const navStyle = {
    display: "flex",
    gap: "20px",
    backgroundColor: "#282c34",
    padding: "15px",
    color: "white",
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
      <Link to="/about" style={{ color: "white", textDecoration: "none" }}>About</Link>
      <Link to="/contact" style={{ color: "white", textDecoration: "none" }}>Contact</Link>
      <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
    </nav>
  );
}
