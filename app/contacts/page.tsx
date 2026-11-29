export default function Contacts() {
  return (
    <main style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Контакты</h1>
      <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '16px', display: 'inline-block', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <p style={{ fontSize: '1.2rem', marginBottom: '10px' }}>📍 <b>Адрес:</b> г. Минск, ул. Учебная, д. 11</p>
        <p style={{ fontSize: '1.2rem', marginBottom: '10px' }}>📞 <b>Телефон:</b> +375 (29) 123-45-67</p>
        <p style={{ fontSize: '1.2rem' }}>✉️ <b>Email:</b> shop@example.by</p>
      </div>
    </main>
  );
}