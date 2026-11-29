import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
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

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  const result = await pool.query(
    'SELECT id, name, price, image, category, description, in_stock FROM products_lab11 WHERE id = $1',
    [resolvedParams.id]
  );

  if (result.rows.length === 0) {
    notFound();
  }

  // Приводим данные к типу Product
  const product = {
    ...result.rows[0],
    price: Number(result.rows[0].price),
    in_stock: result.rows[0].in_stock === true
  } as Product;

  return (
    <main>
      <Link href="/products" style={{ display: 'inline-block', marginBottom: '20px', color: '#4f46e5', fontWeight: '600' }}>
        ← Назад к товарам
      </Link>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', backgroundColor: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '450px', height: '400px', borderRadius: '16px', overflow: 'hidden', flexShrink: 0 }}>
          <Image src={product.image} alt={product.name} fill style={{ objectFit: 'cover' }} priority />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1, minWidth: '300px' }}>
          <span style={{ backgroundColor: '#e0e7ff', color: '#4f46e5', padding: '6px 16px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold', width: 'fit-content', marginBottom: '15px' }}>
            {product.category}
          </span>
          
          <h1 style={{ fontSize: '2.5rem', marginBottom: '15px', color: '#111827' }}>{product.name}</h1>
          
          <p style={{ fontSize: '1.1rem', color: '#6b7280', marginBottom: '30px', lineHeight: '1.8' }}>{product.description}</p>
          
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#4f46e5', marginBottom: '30px' }}>
            {product.price} BYN
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <button disabled={!product.in_stock} style={{ backgroundColor: product.in_stock ? '#4f46e5' : '#9ca3af', color: 'white', border: 'none', padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 'bold', cursor: product.in_stock ? 'pointer' : 'not-allowed', transition: 'background-color 0.2s' }}>
              {product.in_stock ? 'Добавить в корзину' : 'Нет в наличии'}
            </button>

            <span style={{ color: product.in_stock ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>
              {product.in_stock ? '✓ В наличии на складе' : '✗ Ожидается поставка'}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}