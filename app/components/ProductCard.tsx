import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  in_stock: boolean;
};

export default function ProductCard({ id, name, price, image, category, description, in_stock }: ProductCardProps) {
  return (
    <article style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{ position: 'relative', width: '100%', height: '200px' }}>
        <Image src={image} alt={name} fill style={{ objectFit: 'cover' }} />
        <span style={{ 
          position: 'absolute', 
          top: '10px', 
          left: '10px', 
          backgroundColor: '#4f46e5', 
          color: 'white', 
          padding: '4px 10px', 
          borderRadius: '20px', 
          fontSize: '0.8rem' 
        }}>
          {category}
        </span>
      </div>

      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{name}</h2>
        <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '15px', flexGrow: 1 }}>{description}</p>
        
        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4f46e5', marginBottom: '10px' }}>
          {price} BYN
        </p>
        <p style={{ fontSize: '0.85rem', color: in_stock ? '#10b981' : '#ef4444', marginBottom: '15px', fontWeight: 'bold' }}>
          {in_stock ? '✓ В наличии' : '✗ Нет в наличии'}
        </p>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button disabled={!in_stock} style={{
            backgroundColor: in_stock ? '#4f46e5' : '#9ca3af',
            color: 'white', border: 'none', padding: '10px', borderRadius: '8px',
            cursor: in_stock ? 'pointer' : 'not-allowed', fontWeight: '600', flex: 1
          }}>
            В корзину
          </button>
          
          <Link href={`/products/${id}`} style={{
            backgroundColor: '#f3f4f6', color: '#111827', padding: '10px', 
            borderRadius: '8px', fontWeight: '600', textAlign: 'center', flex: 1
          }}>
            Подробнее
          </Link>
        </div>
      </div>
    </article>
  );
}