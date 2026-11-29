import ProductCard from "../components/ProductCard";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  in_stock: boolean;
};

async function getProducts(): Promise<Product[]> {
  const response = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });
  return response.json();
}

export default async function Products() {
  const products = await getProducts();

  return (
    <main>
      <h1>Наши товары</h1>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '24px',
        marginTop: '30px'
      }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            category={product.category}
            description={product.description}
            in_stock={product.in_stock}
          />
        ))}
      </div>
    </main>
  );
}