import ProductCard from "../components/ProductCard";
import { Pool } from 'pg';

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  in_stock: boolean;
};

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export default async function Products() {
  const result = await pool.query(
    'SELECT id, name, price, image, category, description, in_stock FROM products_lab11 ORDER BY id ASC'
  );
  
  // Говорим TypeScript, что row - это объект из БД, и преобразуем его в тип Product
  const products = result.rows.map((row: Record<string, unknown>) => ({
    ...row,
    price: Number(row.price),
    in_stock: row.in_stock === true
  })) as Product[];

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