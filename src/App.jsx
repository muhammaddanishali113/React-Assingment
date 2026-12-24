import "./App.css";

const products = [
  { id: 1,

     name: "iPhone 15",
     price: 180000 }
     ,
  { id: 2,
     name: "Samsung Galaxy S24",
     price: 165000 }
     ,
  { id: 3,
     name: "AirPods Pro", 
    price: 65000 }
    ,
  { id: 4,
     name: "Apple Watch SE",
     price: 85000 }
     ,
  { id: 5,
     name: "Dell Laptop", 
    price: 140000 }
    ,
  { id: 6,
     name: "HP Monitor",
     price: 35000 }
     ,
  { id: 7,
     name: "Asus Keyboard",
     price: 12000 }
     ,
  { id: 8,
     name: "Sony Headphones",
     price: 45000 }
     ,
  { id: 9,
     name: "Acer Laptop", 
    price: 110000 }
    ,
  { id: 10,
     name: "Logitech Mouse", 
    price: 8000 }
    ,
  { id: 11,
     name: "Apple iPad",
     price: 95000 }
     ,
  { id: 12,
     name: "Samsung Tablet", 
    price: 55000 }
    ,
];

function App() {

  // 1. Price Low to High
  const lowToHigh = [...products].sort(
    (a, b) => a.price - b.price
  );

  // 2. Price Greater than 45000 + High to Low
  const highToLow = products
    .filter((product) => product.price > 45000)
    .sort((a, b) => b.price - a.price);

  // 3. Increase Price by 10%
  const increasedPrice = products.map((product) => ({
    ...product,
    price: product.price * 1.10,
  }));

  // 4. Names Starting with A
  const startWithA = products.filter((product) =>
    product.name.toLowerCase().startsWith("a")
  );

  // 5. Top 3 Most Expensive Products
  const topThree = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  // 6. Average Price
  const totalPrice = products.reduce(
    (sum, product) => sum + product.price,
    0
  );

  const average = totalPrice / products.length;

  const averageProducts = products.map((product) => ({
    ...product,
    label:
      product.price < average
        ? "Below Average"
        : "Above Average",
  }));

  // Reusable Product List Component
  const ProductList = ({ data, showLabel = false }) => {
    return (
      <div className="product-grid">
        {data.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>

            <p>
              Price: Rs. {product.price.toLocaleString("en-PK")}
            </p>

            {showLabel && (
              <span
                className={
                  product.label === "Below Average"
                    ? "below"
                    : "above"
                }
              >
                {product.label}
              </span>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="container">

      <h1>React Products Assignment</h1>

      <h2>1. Price Low to High</h2>
      <ProductList data={lowToHigh} />

      <h2>2. Price Greater Than 45000 (High to Low)</h2>
      <ProductList data={highToLow} />

      <h2>3. Price Increased by 10%</h2>
      <ProductList data={increasedPrice} />

      <h2>4. Products Starting with A</h2>
      <ProductList data={startWithA} />

      <h2>5. Top 3 Most Expensive Products</h2>
      <ProductList data={topThree} />

      <h2>6. Below Average or Above Average</h2>

      <p className="average">
        Average Price: Rs. {average.toLocaleString("en-PK")}
      </p>

      <ProductList
        data={averageProducts}
        showLabel={true}
      />

    </div>
  );
}

export default App;
