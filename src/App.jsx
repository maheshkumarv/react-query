import "./App.css";
import { useProduct } from "./hooks/useProducts";

function App() {
  const { isLoading, error, data } = useProduct();
  if (isLoading) return <h1>Loading...</h1>;
  if (error) return <h1>Something went wrong...</h1>;

  const products = data?.products || [];

  return (
    <>
      <div>
        {products.map((product) => (
          <div className="card" key={products.id}>
            <div className="image-container">
              <img src={product.thumbnail} alt={product.title} />
            </div>
            <div className="card-body">
              <h2 className="card-title">{product.title}</h2>
            </div>
            <div className="card-footer">
              <span className="price">${product.price.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
