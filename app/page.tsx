import Link from "next/link";

export default function Home() {
  return (
    <main style={{ textAlign: "center", marginTop: "60px" }}>
      <h1>Web-технологии</h1>
      <p style={{ fontSize: '1.2rem', color: '#4b5563', marginBottom: '40px' }}>
        Добро пожаловать в наш учебный интернет-магазин!
      </p>
      
      <Link href="/products" style={{ 
        backgroundColor: '#4f46e5', 
        color: 'white', 
        padding: '14px 28px', 
        borderRadius: '8px', 
        fontSize: '1.1rem',
        boxShadow: '0 4px 6px rgba(79, 70, 229, 0.2)'
      }}>
        Перейти к товарам
      </Link>
    </main>
  );
}