import ProductCard from "../components/ProductCard";

function Trending({ products }) {
  // Example: Trending = top 8 highest rated products
  const trendingProducts = products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "40px" }}>Trending Deals</h1>
      <div className="grid">
        {trendingProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Trending;