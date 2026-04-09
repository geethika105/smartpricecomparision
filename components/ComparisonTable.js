function ComparisonTable({ basePrice }) {

  const stores = [
    { name: "Amazon", price: basePrice + 200, rating: 4.5 },
    { name: "Flipkart", price: basePrice, rating: 4.4 },
    { name: "Reliance Digital", price: basePrice + 350, rating: 4.3 },
    { name: "Croma", price: basePrice + 500, rating: 4.2 }
  ];

  const lowest = Math.min(...stores.map(s => s.price));

  return (
    <table>

      <thead>
        <tr>
          <th>Store</th>
          <th>Price</th>
          <th>Rating</th>
          <th>Buy</th>
        </tr>
      </thead>

      <tbody>

        {stores.map((store, index) => (

          <tr
            key={index}
            className={store.price === lowest ? "best" : ""}
          >

            <td>{store.name}</td>

            <td>
              ₹{store.price}
              {store.price === lowest && (
                <span className="badge"> Best Deal</span>
              )}
            </td>

            <td>⭐ {store.rating}</td>

            <td>
              <button>Buy</button>
            </td>

          </tr>

        ))}

      </tbody>

    </table>
  );
}

export default ComparisonTable;
