import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar({ setSearchQuery }) {
  const [input, setInput] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(input);
  };

  return (
    <nav className="navbar">
      <h2 className="logo">PriceCompare</h2>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/trending">Trending Deals</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </form>
    </nav>
  );
}

export default Navbar;