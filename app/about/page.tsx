export default function About() {
  return (
    <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 100px)' }}>
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.9)', // Полупрозрачный белый
        backdropFilter: 'blur(10px)', // Эффект размытия (стекло)
        padding: '50px',
        borderRadius: '24px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        maxWidth: '800px',
        width: '100%',
        textAlign: 'center'
      }}>
        <div style={{ 
          fontSize: '4rem', 
          marginBottom: '20px',
          display: 'inline-block',
          animation: 'float 3s ease-in-out infinite' // Анимация парения
        }}>
          🛍️
        </div>
        
        <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#111827' }}>
          О нашем магазине
        </h1>
        
        <p style={{ fontSize: '1.2rem', color: '#4b5563', marginBottom: '30px', lineHeight: '1.8' }}>
          Добро пожаловать в <strong>WebShop</strong>! Это учебное приложение, созданное в рамках дисциплины <strong>«Web-технологии»</strong>. 
          Здесь мы изучаем современные подходы к разработке веб-приложений.
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px',
          marginTop: '40px'
        }}>
          <div style={{ backgroundColor: '#f3f4f6', padding: '20px', borderRadius: '16px' }}>
            <h3 style={{ color: '#4f46e5', marginBottom: '10px' }}>⚛️ React</h3>
            <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Создание интерактивных интерфейсов</p>
          </div>
          
          <div style={{ backgroundColor: '#f3f4f6', padding: '20px', borderRadius: '16px' }}>
            <h3 style={{ color: '#4f46e5', marginBottom: '10px' }}>🚀 Next.js</h3>
            <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Серверный рендеринг и маршрутизация</p>
          </div>
          
          <div style={{ backgroundColor: '#f3f4f6', padding: '20px', borderRadius: '16px' }}>
            <h3 style={{ color: '#4f46e5', marginBottom: '10px' }}>💻 API</h3>
            <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Получение данных на стороне сервера</p>
          </div>
        </div>
      </div>

      {/* Добавляем немного CSS-анимации прямо в файл (для парящей иконки) */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </main>
  );
}