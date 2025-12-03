import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function App() {
  return (
    <div>
      <nav style={{ textDecoration: "none", color: "blue" }}>
        <ul
          style={{
            listStyleType: "none",
            display: "flex",
            flexFlow: "row wrap",
            textDecoration: "none",
            justifyContent: "right",
            gap: "1rem",
          }}
        >
          <li>
            <Link
              to="/"
              style={{
                listStyleType: "none",
                textDecoration: "none",
                color: "#EEBC63",
              }}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/gallery"
              style={{
                listStyleType: "none",
                textDecoration: "none",
                color: "#EEBC63",
              }}
            >
              Gallery
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              style={{
                listStyleType: "none",
                textDecoration: "none",
                color: "#EEBC63",
              }}
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
