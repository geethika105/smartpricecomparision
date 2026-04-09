import ProductCard from "../components/ProductCard";

function Home({ products, searchQuery }) {
  // Filter products by search
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <section className="hero">
        <h1>Compare Product Prices Across Multiple Stores</h1>
        <p>Find the best deals from multiple stores</p>
      </section>

      

      <div className="grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;