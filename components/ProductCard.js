import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="card">

      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>⭐ {product.rating}</p>

      <p>Price ₹{product.price}</p>

      <Link to={`/compare/${product.id}`}>
        <button>Compare</button>
      </Link>

    </div>
  );
}

export default ProductCard;
