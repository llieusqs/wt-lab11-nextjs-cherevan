import ProductCard from "../components/ProductCard";
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export default async function Products() {
  // Запрашиваем данные напрямую из БД
  const result = await pool.query(
    'SELECT id, name, price, image, category, description, in_stock FROM products_lab11 ORDER BY id ASC'
  );
  
  const products = result.rows.map((row: Record<string, unknown>) => ({
    ...row,
    price: Number(row.price),
    in_stock: row.in_stock === true
  }));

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
            key={product.id as number}
            id={product.id as number}
            name={product.name as string}
            price={product.price as number}
            image={product.image as string}
            category={product.category as string}
            description={product.description as string}
            in_stock={product.in_stock as boolean}
          />
        ))}
      </div>
    </main>
  );
}